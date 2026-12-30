# FigurePanel 下一步清单（截止 2027-01-16 15:59 北京时间）

## 已完成（12-28）
- [x] 前端骨架 + 多结构拼版导出原型（index.html，3Dmol 自托管）
- [x] amplify.yml（静态站无构建）、README 草稿

## 需要用户操作（登录/确认归用户）
1. 装 AWS Agent Toolkit 的 Amplify skill 并留使用证明截图（硬性要求）
2. Amplify 控制台连接 GitHub 仓库部署，拿公开 URL（免费层）
3. GitHub 公开仓库用用户账号建，发布前过目

## 我继续做
- [ ] 原型实测：点 demo 四结构出图、导出 PNG 检查（需浏览器验证）
- [ ] 接 pymol-render 后端：每面板提交批量渲染、token 走后端代理不暴露前端
- [ ] 统一比例尺、期刊尺寸预设（单栏/双栏 mm）、TIFF/PDF 导出
- [ ] 上传结构文件（PDB/mmCIF）、AlphaFold ID
- [ ] 3 分钟演示视频（英文旁白、无价格）+ 500 词文章（含成本账）
- [ ] 01-13 前自查清单、公开 URL 外部实测、提前提交

## 风险
- 与已发布 PyMOL 站功能相邻：文章/视频明确新应用、新工作流（多结构拼版）
- 后端 token 不能写进前端代码

## 2026-12-28 推进记录
- [x] 原型升级：上传 PDB/mmCIF、期刊尺寸（90/180mm@300dpi）、等比导出、raytrace 入口
- [x] backend/proxy.mjs 代理（token 服务端、限流、路径白名单）+ 部署说明
- [x] tests/run-tests.mjs 19 项全过；导出样例 docs/export-sample-2126px.png（占位面板，非真实渲染）
- [x] 文章草稿 901 词、视频脚本、提交清单（submission/）
- [x] 本地 git 仓库已初始化并首提交，未推送（gh 未登录）
- [ ] 待用户：Agent Toolkit skill 安装证明、GitHub 建仓推送、Amplify 部署、代理函数部署、视频录制上传、Builder Center 发文提交

## 2026-12-29 晨间核实
- 公开仓库 https://github.com/z493309460-cloud/figurepanel 仍只有占位 README.md + index.html（main，2 commits）
- https://figurepanel.amplify.app 仍是 Amplify 占位页，未部署完整原型
- 本地完整原型重跑 tests/run-tests.mjs：19/19 通过，后端 /health 正常、未授权 /jobs 返回 401、页面无 token
- 下一步：把本地完整版推到 GitHub main，触发 Amplify 部署后公网实测 demo 四结构与 PNG 导出；需要登录时给用户网址

## 2026-12-30 下午推进
- 上传解析实测：用仓库自带 3Dmol 解析 RCSB 1CRN 的 PDB 与 mmCIF，均得 327 原子（代码传的 fmt 字符串 pdb/cif 正确）；文件选择器点击本身未在真浏览器驱动（浏览器只读模式点不了上传）。
- 提交材料去占位/去不实声称：视频脚本描述填真 URL；README 补线上与仓库链接、标注代理未部署；文章草稿删去「已装 Agent Toolkit skill」与代理已上线的现在时声称，改为真实口径并留 TODO，装好留证明后再恢复；清单勾掉已完成的建仓/部署。
- 第三轮修复仍本地待推（1413393 + 本次文档提交），等用户在线批准审批卡后一次推完并公网复测。
