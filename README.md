# Miku Band Pet — Xiaomi Smart Band 10 NFC

阶段：第一阶段源码骨架（Vela JS Quick App 原型），不是可安装成品。

## 设备参数
- 目标设备：Xiaomi Smart Band 10 NFC
- 物理分辨率：212 × 520
- Vela `designWidth`：106 DP
- 安装包目标：`.rpk`

## 当前实现
- 37 个表情状态 ID（状态映射已建立，尚未接入角色帧动画）
- 自主行为：眨眼/漂移占位动画、空闲心情变化
- 心情数据：亲密度、精力、无聊值
- 电量读取、短震动反馈、本地状态保存
- 25 分钟专注提醒
- 每日 21:30 睡前提醒（仅应用前台运行时可靠）

## 尚未完成
1. 尚未接入经许可核验的 Q 版初音本地素材；当前页面是字符占位符。
2. 37 个状态尚未制作成完整动画。
3. 尚未在 AIoT IDE / Vela 模拟器构建。
4. 尚未在 Xiaomi Smart Band 10 NFC 真机验证。
5. 不保证应用后台提醒可靠性；第一版以桌面前台宠物为主。

## 构建前提
需要 Node.js、AIoT IDE / Vela 工具链。真实设备部署前必须先完成模拟器验证，并单独确认 Band 10 NFC 的部署方式。不要在未验证兼容性前安装第三方调试工具。

## 项目来源
- 主开发脚手架（MIT）：https://github.com/oryonatan/xiaomi-band-development
- 部署流程参考：https://github.com/sohamashodiya/miband-dev

AstroBox 是第三方工具，不是小米官方产品。不要向不熟悉的第三方软件提供小米账号密码。
