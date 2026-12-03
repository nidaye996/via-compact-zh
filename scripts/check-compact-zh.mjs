import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import ts from 'typescript';

const src = new URL('../src/', import.meta.url);
const readJson = (path) => JSON.parse(readFileSync(new URL(path, src), 'utf8'));
const translations = {
  ...readJson('locales/zh.json'),
  ...readJson('locales/zh-compact.json'),
};
const missing = new Set();

function checkLabel(label) {
  if (!Object.hasOwn(translations, label) || !translations[label]) {
    missing.add(label);
  }
}

function checkComponent(file) {
  const source = ts.createSourceFile(
    file.pathname,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.TSX,
  );
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 't' &&
      node.arguments.length > 0 &&
      ts.isStringLiteralLike(node.arguments[0])
    ) {
      checkLabel(node.arguments[0].text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

function walk(directory) {
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.tsx')) checkComponent(path);
  }
}

walk(new URL('components/panes/', src));
checkComponent(new URL('components/Home.tsx', src));
for (const label of [
  'English (US)', 'Backlight', 'Clicky Toggle', 'Split Encoder', 'ISO Enter',
  'Number of times that the key shakes off', 'solid_color', 'riverflow',
]) {
  checkLabel(label);
}

assert.deepEqual([...missing].sort(), [], 'Missing Simplified Chinese labels');
console.log('Simplified Chinese configuration labels verified');
