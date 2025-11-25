# 部署检查清单 ✅

部署前请确认以下事项：

## 📋 部署前准备

### 1. 代码准备
- [ ] 代码已提交到GitHub仓库
- [ ] `.env` 文件已添加到 `.gitignore`（不会提交到Git）
- [ ] 所有依赖已安装（`npm install`）

### 2. 环境变量准备
- [ ] 已获取火山方舟API密钥（`VOLCANO_API_KEY`）
- [ ] 已获取火山方舟模型端点ID（`VOLCANO_MODEL`）
- [ ] 已确认API URL（`VOLCANO_API_URL`）

### 3. 测试
- [ ] 本地开发环境运行正常
- [ ] 前端可以成功调用后端API
- [ ] 可以成功生成家书

## 🚀 部署步骤

### 后端部署（Railway）

- [ ] 已注册Railway账号
- [ ] 已创建新项目并连接GitHub仓库
- [ ] Root Directory设置为 `backend`
- [ ] Start Command设置为 `npm start`
- [ ] 已设置所有环境变量：
  - [ ] `PORT=3001`
  - [ ] `VOLCANO_API_KEY`
  - [ ] `VOLCANO_API_URL`
  - [ ] `VOLCANO_MODEL`
  - [ ] `FRONTEND_URL`（先设为临时值，部署前端后更新）
- [ ] 部署成功，已获取后端URL

### 前端部署（Vercel）

- [ ] 已注册Vercel账号
- [ ] 已导入GitHub仓库
- [ ] Root Directory设置为 `frontend`
- [ ] Build Command设置为 `npm install && npm run build`
- [ ] Output Directory设置为 `dist`
- [ ] 已设置环境变量：
  - [ ] `VITE_API_URL=https://你的railway后端地址/api`
- [ ] 部署成功，已获取前端URL

### 最终配置

- [ ] 已更新Railway的 `FRONTEND_URL` 为Vercel域名
- [ ] Railway已自动重新部署

## ✅ 部署后验证

- [ ] 访问前端URL，页面正常加载
- [ ] 测试生成家书功能，可以成功生成
- [ ] 检查浏览器控制台，无错误信息
- [ ] 检查后端日志（Railway Logs），无错误信息

## 🔒 安全检查

- [ ] 确认 `.env` 文件未提交到Git
- [ ] 确认API密钥未泄露
- [ ] 确认使用HTTPS（Vercel和Railway默认提供）
- [ ] 确认CORS配置正确

## 📝 后续优化（可选）

- [ ] 配置自定义域名
- [ ] 设置监控和告警
- [ ] 配置CDN加速
- [ ] 设置备份策略

## 🆘 遇到问题？

1. 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 详细部署指南
2. 查看 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) 故障排除指南
3. 检查Railway和Vercel的日志
4. 确认环境变量配置正确

---

**完成所有检查项后，你的应用就可以公网访问了！** 🎉

