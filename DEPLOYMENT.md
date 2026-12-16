# 发布到 GitHub 的内容清单

## 1. 作为 GitHub Release 附件（大文件，约 590MB，不进 git 历史）
- d3d9.original.dll (294.7 MB) — RTX Remix 0.1.1 原始 d3d9.dll
- d3d9.zh-final.dll (295.94 MB) — **最终中文修改版**（部署用）
- zh_subset2.ttf (1.24 MB) — 重新生成的微软雅黑子集字体（1529 码位，已内嵌于修改版）

## 2. 应该进 git 仓库的文件（脚本 / 数据 / 文档，< 50MB）
- README.md — 项目说明
- release/ 脚本与数据（翻译表、构建脚本、校验脚本）
- 翻译数据：desc_remaining.json（559 条描述）、dv_zh.json（调试视图中文）、codepoints.json（1529 码位）、各 desc_z*.json 批次
- 工具脚本：subset2.js（字体子集构建）、safe_apply.js（安全字符串替换）、font_swap8_stage1/2.js（字体嵌入）、verify_swap8 / 校验脚本

## 3. 不需要部署的文件（保留本地）
- 中间过程备份：font_swap*_stage*.bin、d3d9.zh*.bak、d3d9.zh.dll、d3d9.v3h.dll 等（已清理）
- 分析日志：headless-import.log、strings.txt、lea_refs.json 等（可选）
