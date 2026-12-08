# omp-zh

将 [oh-my-pi](https://github.com/can1357/oh-my-pi) 的原生 `/settings` 设置页翻译为简体中文。可以用中文搜索 522 个设置项，查看选项说明和警告，并直接在原面板修改设置。

## 一键安装

适用于 **omp 19.4.9**。可运行 `omp --version` 确认版本，然后在终端执行：

```sh
omp install https://github.com/zerx-lab/omp-zh.git
```

重新启动 omp，在会话中输入 `/settings`。例如，搜索「终端超链接」，选择「始终」。界面显示中文，配置文件保存原生枚举值 `always`。

## 更新插件

通过上方一键安装命令安装后，运行以下命令即可更新到 GitHub 上的最新提交。

```sh
omp plugin upgrade omp-zh
```

如果使用 `omp plugin link .` 链接了本地 Git 仓库，在插件源码目录运行 `git pull --ff-only` 即可更新。更新完成后重启 omp，再打开 `/settings`。

## 汉化范围

插件翻译设置名称、说明、警告、选项，以及页签、分组、搜索框、终端操作提示、插件管理和服务商并发限制编辑器。品牌名、配置键、快捷键和用户输入保留原文。

打开设置窗口时，插件把中文文案交给原生面板建立搜索索引，并翻译面板组件自身提供的文字。编辑、校验、凭据遮罩和保存由 omp 处理。插件依赖 19.4.9 的面板内部接口，加载时会检查版本。

## 本地开发

在源码目录执行 `omp plugin link .`，重启 omp 即可试用本地修改。运行 `bun run test` 会使用临时配置目录和本机的 omp 19.4.9 验证翻译覆盖率、中文搜索、设置保存和终端绘制。

## 许可证

[MIT](LICENSE)。终端绘制器包含改编自 oh-my-pi 的代码，原作者声明保留在 `terminal-painter.ts` 文件头。
