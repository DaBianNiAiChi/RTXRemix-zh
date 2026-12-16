# RTX Remix d3d9.dll 简体中文化补丁

将 RTX Remix（Minecraft 1.21.1 Fabric 的 rtx-remix-renderer 0.1.1 模组）内置渲染器 `d3d9.dll` 的游戏内 ImGui 界面**简体中文化**。

## 文件说明

| 文件 | 说明 |
|---|---|
| `d3d9.original.dll` | RTX Remix 模组原始 `d3d9.dll`（来自 rtx-remix-renderer-0.1.1.jar，native/remix-sdk-win64/d3d9.dll） |
| `d3d9.zh-final.dll` | **最终中文化修改版**，直接替换 `.../remix-sdk/d3d9.dll` 使用 |
| `zh_subset2.ttf` | 重新生成的微软雅黑子集字体（1529 码位：ASCII + 中文 + 标点），已内嵌在修改版 DLL 内 |

### 修改版 SHA-256

```
d3d9.zh-final.dll  C64C57225F78454B3A777B81530ACAB1401960B2B4F02EC5AEB4DBEB55E96EC3
d3d9.original.dll  A8365272734CF5541E3600AEACB445C0FD102187DC3A167495A56809CE5891D9
```

## 修改内容（技术摘要）

1. 新增 PE 节 `.zhfont`（va 0x126f1000，raw 0x126b3600），内含：
   - 中文字体子集 TTF（1301152 字节，微软雅黑子集，含 ASCII 0x20–0x7E 与中文 0x4E00–0x9FFF 等 1529 码位）
   - ImGui 字形范围数组（`{0x20,0xFF,0x3000,0x303F,0x4E00,0x9FFF,0xFF00,0xFFEF,0}`）
   - 5 段 x64 shellcode：替换原有字体加载调用，改为调用 `ImFontAtlas::AddFontFromMemoryTTF`（rva 0x3a4230）加载 `.zhfont` 内字体
   - 放不下的中文文本（搬移字符串）
2. `.text` 里 5 处 5 字节 `jmp` 跳转到 shellcode；返回地址 0x1b1f6f / 0x1b1fab / 0x1b1fe0 / 0x1b2038 / 0x1b2074
3. 32 处 `lea reg,[rip+disp]` 指向 `.zhfont` 的搬移中文串
4. PE 头：`NumberOfSections = 9`，`SizeOfImage = 0x12830000`，`.zhfont` vs 0x13e1e8 / rs 0x13e200
5. 应用了 500+ 条手工润色翻译（图形设置悬停描述、开发者菜单、调试视图名称、设置管理 UI、组件文档等）

## 部署方法

把 `d3d9.zh-final.dll` 复制并重命名为 `d3d9.dll`，覆盖：

```
<Minecraft版本>/remix-sdk/d3d9.dll
```

（原文件可用 `d3d9.original.dll` 还原）

## 翻译覆盖

- 全部用户图形设置悬停描述（559 条 `desc_remaining.json` 中的全部）
- 开发者菜单、设置管理界面、画质预设、图层、组件组件文档、调试视图名称
- UI 标签（Capture、Debug、Bloom、Vignette、Post FX、RayQuery 等）
- 已知保留英文：DXVK/NGX/DLSS 日志、函数名、部分未找到引用的短标签（无关紧要）

## 已知限制

- 只针对 rtx-remix-renderer 0.1.1 的 win64 d3d9.dll
- 游戏内少量 UI 标签仍为英文（日志类为主）

