# 快速部署指南 ⚡

5分钟将「云端家书」部署到公网！

## 🎯 方案：Vercel（前端）+ Railway（后端）

### 第一步：部署后端到Railway（3分钟）

1. **访问Railway**
   - 打开 https://railway.app
   - 点击 "Start a New Project"
   - 使用GitHub账号登录

2. **创建项目**
   - 选择 "Deploy from GitHub repo"
   - 选择你的仓库
   - Railway会自动检测到项目

3. **配置项目**
   - 点击项目设置（Settings）
   - 找到 "Root Directory"，设置为 `backend`
   - 找到 "Start Command"，设置为 `npm start`

4. **设置环境变量**
   - 点击 "Variables" 标签
   - 添加以下环境变量：
     ```
     PORT=3001
     VOLCANO_API_KEY=你的火山方舟API密钥
     VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
     VOLCANO_MODEL=你的模型端点ID
     FRONTEND_URL=https://your-app.vercel.app（稍后更新）
     ```

5. **获取后端URL**
   - 部署完成后，Railway会提供一个URL
   - 格式：`https://your-app.up.railway.app`
   - **复制这个URL，下一步会用到**

### 第二步：部署前端到Vercel（2分钟）

1. **访问Vercel**
   - 打开 https://vercel.com
   - 使用GitHub账号登录
   - 点击 "Add New Project"

2. **导入项目**
   - 选择你的GitHub仓库
   - 点击 "Import"

3. **配置项目**
   - **Framework Preset**: 选择 "Other" 或 "Vite"
   - **Root Directory**: 设置为 `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Output Directory**: `dist`

4. **设置环境变量**
   - 在 "Environment Variables" 中添加：
     ```
     VITE_API_URL=https://your-app.up.railway.app/api
     ```
     （使用第一步获取的Railway URL）

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成（约1-2分钟）

6. **获取前端URL**
   - 部署完成后，Vercel会提供一个URL
   - 格式：`https://your-app.vercel.app`
   - **复制这个URL**

### 第三步：更新CORS配置（1分钟）

1. **回到Railway**
   - 进入你的项目设置
   - 找到环境变量 `FRONTEND_URL`
   - 更新为你的Vercel URL：
     ```
     FRONTEND_URL=https://your-app.vercel.app
     ```
   - Railway会自动重新部署

2. **完成！**
   - 访问你的Vercel URL
   - 应用已经可以公网访问了！

## ✅ 验证部署

1. **测试后端**
   ```bash
   curl https://your-app.up.railway.app/api/health
   ```
   应该返回：`{"success":true,...}`

2. **测试前端**
   - 访问你的Vercel URL
   - 尝试生成一封家书
   - 如果成功，说明部署完成！

## 🔧 常见问题

### Q: Railway部署失败？
- 检查Root Directory是否设置为 `backend`
- 检查环境变量是否都设置了
- 查看Railway的日志（Logs标签）

### Q: Vercel构建失败？
- 检查Root Directory是否设置为 `frontend`
- 检查Build Command是否正确
- 查看Vercel的构建日志

### Q: 前端无法调用后端API？
- 检查 `VITE_API_URL` 环境变量是否正确
- 检查Railway的 `FRONTEND_URL` 是否设置为Vercel域名
- 检查浏览器控制台是否有CORS错误

### Q: 如何更新代码？
- 推送到GitHub后，Railway和Vercel会自动重新部署
- 无需手动操作！

## 📝 下一步

- 自定义域名（Vercel和Railway都支持）
- 设置环境变量（生产环境使用不同的API密钥）
- 监控和日志（Railway和Vercel都提供）

## 🎉 完成！

你的应用现在已经部署到公网了！分享给你的用户吧！

