# 快速启动指南

## 1. 配置环境变量

进入 `backend` 目录，复制 `.env.example` 为 `.env`：

```bash
cd backend
cp .env.example .env
```

编辑 `.env` 文件，填入你的火山方舟API配置。

## 2. 安装依赖

**后端：**
```bash
cd backend
npm install
```

**前端：**
```bash
cd frontend
npm install
```

## 3. 启动服务

**终端1 - 后端：**
```bash
cd backend
npm run dev
```

**终端2 - 前端：**
```bash
cd frontend
npm run dev
```

## 4. 访问应用

打开浏览器访问：http://localhost:5173

## 注意事项

- 确保火山方舟API密钥和模型端点配置正确
- 如果遇到CORS错误，检查 `FRONTEND_URL` 配置
- API响应格式可能因火山方舟版本而异，如遇问题请查看 `backend/config/volcano.js` 中的响应解析逻辑

