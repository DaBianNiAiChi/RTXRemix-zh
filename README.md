# RTX Remix 简体中文版 | RTX Remix Chinese Localization

**Minecraft 1.21.1 Fabric 的 rtx-remix-renderer 0.1.1 模组简体中文版**：把模组内置渲染器 `d3d9.dll` 的游戏内 ImGui 界面中文化，并内嵌中文字体。直接可用的完整模组文件。

**本汉化由答辩你爱吃制作，完全免费。原模组版权归英伟达公司所有。**
*Localized by DaBianNiAiChi. Free. Original mod (c) NVIDIA.*

---

## 下载 / Download

见 [Releases](../../releases) 页面。共有两个版本，**按你的平台选**：

| 版本 | 文件名 | 大小 | 适用平台 |
|---|---|---|---|
| **精简版（推荐）** | `rtx-remix-renderer-0.1.1-zh-lite.jar` | 596.1 MB | **Windows x64**（绝大多数人） |
| **完整版** | `rtx-remix-renderer-0.1.1-zh.jar` | 988.1 MB | **ARM 平台**（Windows ARM / macOS ARM / Linux ARM） |

**Windows x64 用户下载精简版即可，功能与完整版完全相同。**

**如果你用的是 ARM 版 Windows，不要下精简版（精简版去掉了 ARM 原生库），请下载完整版。**

> 精简版去掉了整个 `native/remix-sdk-arm64/` 目录（826 MB 解压 / 约 392 MB 压缩）和两个 `crashpad_handler.exe`。
> 原因：CurseForge 不允许 jar 内包含 `.exe`；且 ARM 库在 Windows x64 上不会被加载。
> 汉化版 `d3d9.dll` 与完整版逐字节一致（SHA256 `C64C5722…`）。

### 安装

1. 删除或移开原版 `rtx-remix-renderer-0.1.1.jar`
2. 把下载的 jar 放到 `versions/<版本>/mods/`

---

## 汉化内容 / What's localized

- 游戏内 Remix 菜单（图形、开发者、捕获、调试视图、组件库等）简体中文
- 内嵌 msyh 子集字体（1538 码位：ASCII + 中文 + 标点），不再缺字
- 欢迎页显示中文署名和版权声明
- 只改了 `d3d9.dll`，其余原生库和模组内容不变

---

## 文件校验 / Verification

SHA256 见 [SHA256.txt](SHA256.txt)

---

## 技术说明

### 一、目标与地址规则

**目标**：`rtx-remix-renderer-0.1.1.jar` 内的 `native/remix-sdk-win64/d3d9.dll`

**架构**：PE32+（x64），ImageBase `0x180000000`

**地址换算**：
```
RVA = VA − ImageBase
文件偏移 = 节 raw + (RVA − 节 va)
```

### 二、新增 PE 节 `.zhfont`

```
va   0x126f1000
raw  0x126b3600
vs   0x13e1e8
rs   0x13e200
```

节内容：
- **中文字体子集 TTF**（1301152 字节，微软雅黑子集，含 ASCII 0x20–0x7E 与中文 0x4E00–0x9FFF 等 1529 码位）
- **ImGui 字形范围数组**：`{0x20,0xFF,0x3000,0x303F,0x4E00,0x9FFF,0xFF00,0xFFEF,0}`
- **5 段 x64 shellcode**：替换原有字体加载调用，改为调用 `ImFontAtlas::AddFontFromMemoryTTF`（rva `0x3a4230`）加载 `.zhfont` 内字体
- **放不下的中文文本**（搬移字符串）

### 三、跳转与引用

**`.text` 里 5 处 5 字节 `jmp` 跳转到 shellcode**

返回地址：`0x1b1f6f` / `0x1b1fab` / `0x1b1fe0` / `0x1b2038` / `0x1b2074`

**35 处 `lea reg,[rip+disp]` 指向 `.zhfont` 的搬移中文串**

**PE 头**：`NumberOfSections = 9`，`SizeOfImage = 0x12831000`

### 四、翻译覆盖

- 全部用户图形设置悬停描述（559 条 `desc_remaining.json` 中的全部）
- 开发者菜单、设置管理界面、画质预设、图层、组件组件文档、调试视图名称
- UI 标签（Capture、Debug、Bloom、Vignette、Post FX、RayQuery 等）
- 已知保留英文：DXVK/NGX/DLSS 日志、函数名、部分未找到引用的短标签

### 五、分析工具

`tools/` 目录包含：
- Ghidra 脚本：`Callers.java`、`Decomp.java`、`DumpAsm.java`、`DumpStrings.java`、`Xrefs.java`、`XrefsAny.java`、`XrefsUI.java`
- 字体子集：`subset2.js`
- 字符串替换：`safe_apply.js`、`dump_strings.py`

---

## 原模组 / Original mod

- 源码仓库：https://github.com/NVIDIAGameWorks/rtx-remix-minecraft
- 本汉化基于 rtx-remix-renderer 0.1.1 的 win64 `d3d9.dll`

---

## 已知限制

- 只针对 rtx-remix-renderer 0.1.1 的 win64 d3d9.dll
- 精简版不含 ARM 原生库，ARM 用户请下载完整版
- 游戏内少量 UI 标签仍为英文（日志类为主）

---

## 免责声明 / Disclaimer

**本项目仅用于学习研究，不提供任何游戏本体的修改或破解。**

- **本汉化仅翻译了 RTX Remix 渲染器的游戏内界面文本**
- **原模组版权归 NVIDIA Corporation 所有**（RTX Remix，MIT 协议）
- **如原版权方认为内容不当，请通过 Issue 联系，将立即移除**

This project is for learning and research only. It only translates the in-game UI text of the RTX Remix renderer. The original mod is Copyright (c) NVIDIA Corporation (RTX Remix, MIT License).

---

## 许可证 / License

MIT，见 [LICENSE](LICENSE)。原模组版权归 NVIDIA Corporation 所有。
