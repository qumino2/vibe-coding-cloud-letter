# Railway 部署问题修复 🔧

## 问题：npm: command not found

Railway的Nixpacks构建系统没有正确检测到Node.js项目。

## ✅ 解决方案

我已经创建了以下配置文件来修复这个问题：

### 1. `backend/.nvmrc`
指定Node.js版本为18

### 2. `backend/nixpacks.toml`
明确告诉Nixpacks如何构建项目

### 3. 更新了 `railway.json`
简化配置，让Railway自动检测

## 🚀 下一步操作

### 方法1：在Railway设置Root Directory（推荐）

1. **进入Railway项目设置**
   - 打开你的Railway项目
   - 点击 "Settings" 标签

2. **设置Root Directory**
   - 找到 "Root Directory" 设置
   - 设置为：`backend`
   - 保存

3. **重新部署**
   - Railway会自动重新部署
   - 这次应该能正确检测到Node.js项目

### 方法2：如果方法1不行，使用Dockerfile

如果Nixpacks还是有问题，可以创建Dockerfile：

在 `backend` 目录创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
```

然后在Railway设置中：
- Root Directory: `backend`
- Build Command: 留空（使用Dockerfile）
- Start Command: 留空（使用Dockerfile）

## 📝 验证

部署成功后，检查：
1. 构建日志中应该看到 `npm install` 成功执行
2. 服务应该能正常启动
3. 访问健康检查端点：`https://your-app.up.railway.app/api/health`

## 🔍 如果还有问题

1. **检查Railway日志**
   - 查看详细的构建日志
   - 确认Node.js版本是否正确安装

2. **确认环境变量**
   - 确保所有必需的环境变量都已设置
   - 特别是 `VOLCANO_API_KEY` 和 `VOLCANO_MODEL`

3. **检查Root Directory**
   - 确保Railway的Root Directory设置为 `backend`
   - 这样Railway会在backend目录中查找package.json

---

**推荐使用方法1，最简单有效！** 🎯

