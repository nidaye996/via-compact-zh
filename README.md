# VIA 紧凑中文版

这个分支基于 [the-via/app](https://github.com/the-via/app)，保留上游的键位、宏和固件通信。配置页的键盘预览会随窗口高度缩放，下面的菜单和控制区可独立滚动。简体中文补充了常用键码、布局名称以及 GMK26 的灯效和专用键说明。

## 在本机改键

安装 Node.js 22 和 Bun 后，从仓库运行：

```bash
git clone https://github.com/nidaye996/via-compact-zh.git
cd via-compact-zh
bun install --frozen-lockfile
bun run build
bun run preview --host localhost --port 4173 --strictPort
```

1. 在 Chrome 或 Edge 打开 [http://localhost:4173](http://localhost:4173)。可从右上角的语言菜单切换到中文。
2. GMK26 用数据线连接并切到 USB 模式。在「设置」里启用「设计」标签，到「设计」里加载厂商的 V3 JSON。保持 V2 定义关闭。
3. 回到「配置」选择并授权设备，再用左侧的「按键」或「宏」编辑。以后的浏览器访问使用同一个地址，便于保留授权和导入的定义。

升级本地副本时，在仓库目录运行 `git pull --ff-only`，重新安装锁定的依赖并执行构建。退出旧的本地预览后按上面的命令重新启动。

## GMK26 定义

沿用与你的硬件匹配的厂商 JSON。这里验证的定义使用 `36B0:3083`、`6×7` 矩阵。灯效、蓝牙通道、查电量、锁键和消抖等文字由界面翻译。设备 ID、矩阵坐标、旋钮索引、自定义键顺序和灯效编号沿用原文件。宏和实际键位由键盘固件提供，当前方案可从「保存/加载」导出。

厂商的 `ISO Enter` 标签似乎描述的是顶部横向双宽键选项，具体含义需按实物确认。本分支保留这个选项的标记和行为。

## 跟进上游

仓库的 **Sync VIA upstream** 工作流每天检查 `the-via/app:main`，也可在 Actions 手动运行。上游有新提交时，先在临时环境合并，执行简体中文检查和生产构建，再用普通快进推送更新本仓库。定时同步遇到文件合并冲突时，会在运行摘要中明确列出冲突并跳过更新，保留上一次通过的版本，避免每天重复发送失败通知；手动运行仍会报错，其他合并错误、检查或推送失败也仍会报错。遇到冲突时应在本地解决，并运行 `node scripts/check-compact-zh.mjs` 和 `bun run build` 后提交。

上游代码和本项目均按 [GPL-3.0](LICENSE) 发布。

---

# [VIA Web Application](https://usevia.app) - Your keyboards best friend

![android-chrome-192x192](https://user-images.githubusercontent.com/1714072/222621960-ddfb8ee6-a486-4c66-8852-b204ba7c807b.png)

[![Azure Static Web Apps CI/CD](https://github.com/the-via/app/actions/workflows/azure.yml/badge.svg)](https://github.com/the-via/app/actions/workflows/azure.yml)

VIA is a powerful, open-source web-based interface for configuring your [QMK](https://qmk.fm)-powered mechanical keyboard. It allows you to customize your keymaps, create macros, and adjust RGB settings (if it has RGB) on the fly, without needing to recompile your keyboard's firmware. This makes keyboard customization easier and more accessible for everyone.

## Getting VIA to support your keyboard

Are you a keyboard maker or a developer interested in adding support for your keyboard? We welcome contributions to the VIA project!

1. The source code of the keyboard **has to be merged** in [QMK Firmware Repositories](https://github.com/qmk/qmk_firmware) Master branch.
2. Your `keymaps/via` keymap **has to be merged** in [VIA's QMK Userspace Repository](https://github.com/the-via/qmk_userspace_via) Main branch.
3. Create a definition in JSON format for your keyboard and submit it as a pull request to [VIA's Keyboards Repository](https://github.com/the-via/keyboards) Master branch.

Please follow our [Specification documentation](https://www.caniusevia.com/docs/specification) carefully to ensure your pull request is smoothly reviewed and merged.

## Local development setup

Start by cloning [`the-via/keyboards`](https://github.com/the-via/keyboards.git) then install dependencies with `npm install` and finally `npm run build`. You should see
the output folder `dist`. This should be copied or symlinked to our repo's `public/definitions` folder.

```bash
# Inside the-via/app
public/definitions -> ../../keyboards/dist
```

### Useful commands

#### `npm run dev`

Runs the app in the development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

#### `npm run build`

Builds a static copy of your site to the `build/` folder.
Your app is ready to be deployed!

#### `npm run test`

Launches the application test runner.
Run with the `--watch` flag (`npm test -- --watch`) to run in interactive watch mode.

---

This project is tested with [BrowserStack](https://www.browserstack.com/).

## Looking for an offline app?

@cebby2420 has kindly made a desktop app that does so.

You can find it at [https://github.com/cebby2420/via-desktop](https://github.com/cebby2420/via-desktop).

**NOTE: This project has no official affiliation with VIA, and we cannot provide support for it.**

## Facing Issues?

If you encounter any issues or bugs while using the [VIA web application](https://usevia.app), please report them by opening an issue in the [Issues section](https://github.com/the-via/app/issues). This will help us to track down and resolve problems, and improve the VIA experience for everyone.

Before reporting, please make sure to check if an issue has already been reported. Thank you!
