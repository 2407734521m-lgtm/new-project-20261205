# Miku Band Pet — Xiaomi Smart Band 10 NFC

小米手环 10 NFC 横屏桌面宠物项目。当前阶段为 Vela JS Quick App 原型脚手架（0.1.0），不是可安装成品。

## 目标设备
- Xiaomi Smart Band 10 NFC
- 物理分辨率：212 × 520
- Vela designWidth：106 DP

## 当前原型范围
- 本地状态：好感度、精力、无聊度
- 电量读取与低电量状态
- 点击互动与短震动反馈
- 25 分钟专注提醒
- 每日 21:30 睡前提醒
- 37 个表情状态标识（尚未完成对应角色动画素材）

## 技术基础
- [oryonatan/xiaomi-band-development](https://github.com/oryonatan/xiaomi-band-development)：主要 Vela 开发脚手架
- [sohamashodiya/miband-dev](https://github.com/sohamashodiya/miband-dev)：仅作部署流程参考

## 当前限制
- 角色仍是临时占位符；尚未集成获得明确授权、可本地打包的 Q 版初音未来素材。
- 37 个状态尚未制作成完整逐帧/骨骼动画。
- 尚未使用 AIoT IDE 构建，也未在模拟器或实体手环上验证。
- 不要将当前版本视为可安装的 RPK 成品。

## 构建前提
需要 Node.js、Vela / AIoT 工具链；真实设备部署还需按设备兼容性验证 ADB 与 Mi Fitness 流程。不要在未验证兼容性前安装第三方调试工具。

## 目录
- `src/manifest.json`：应用配置（designWidth 106）
- `src/app.ux`：应用生命周期
- `src/pages/index/index.ux`：宠物原型界面和交互
- `src/common/pet-state.js`：本地状态逻辑
- `src/common/expressions.js`：37 个表情状态标识
- `src/common/miku/ASSET-NOTES.md`：角色素材授权与集成说明
