# RTX Remix 简体中文修改版

**Minecraft 1.21.1 Fabric 的 rtx-remix-renderer 0.1.1 模组简体中文修改版**：把模组内置渲染器 `d3d9.dll` 的游戏内 ImGui 界面中文化，并内嵌中文字体。不是补丁，是一整个可直接使用的模组文件。

**本模组由答辩你爱吃汉化，模组和汉化均为完全免费。原模组版权归英伟达公司所有。**
*Localized by DaBianNiAiChi. Free. Original mod (c) NVIDIA.*

## 下载 / Download

见 [Releases](../../releases) 页面。

- **最终模组（下载这个）**：`rtx-remix-renderer-0.1.1-zh.jar` —— 直接放进 `.minecraft/mods/`，和原版模组二选一。
- 其他附件（给需要单独改 DLL 的人）：`d3d9.zh-final.dll`、`d3d9.original.dll`（原版备份）、`zh_subset2.ttf`

### 安装

1. 删除或移开原版 `rtx-remix-renderer-0.1.1.jar`
2. 把 `rtx-remix-renderer-0.1.1-zh.jar` 放到 `versions/<版本>/mods/`

## 修改内容 / What's changed

- 游戏内 Remix 菜单（图形、开发者、捕获、调试视图、组件库等）简体中文
- 内嵌 msyh 子集字体（1538 码位：ASCII + 中文 + 标点），不再缺字
- 欢迎页显示中文署名和版权声明
- 只改了 `d3d9.dll`，其余原生库和模组内容不变

## 文件校验 / Verification

SHA256 见 [SHA256.txt](SHA256.txt)

## 技术说明 / Technical

- 目标：`rtx-remix-renderer-0.1.1.jar` 内 `native/remix-sdk-win64/d3d9.dll`
- 新增 PE 节 `.zhfont`：内嵌字体、ImGui 字形范围数组、5 段 x64 shellcode（`ImFontAtlas::AddFontFromMemoryTTF`，rva 0x3a4230）、搬移字符串
- `.text` 5 处 jmp → shellcode；35 处 lea 指向搬移字符串；SOI 0x12831000
- 559 条图形设置描述 + 调试视图 + 组件文档 + UI 标签（手工润色）
- 分析工程与脚本：`tools/`（Ghidra 脚本、字体子集脚本、字符串替换工具）

## 许可证 / License

MIT，见 [LICENSE](LICENSE)。原模组版权归 NVIDIA Corporation 所有（RTX Remix，MIT）。
