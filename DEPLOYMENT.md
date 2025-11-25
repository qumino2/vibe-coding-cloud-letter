# 部署指南 🚀

将「云端家书」部署到公网的完整指南。

## 📋 部署方案概览

### 方案1：Vercel + Railway（推荐，最简单）
- **前端**：Vercel（免费，自动HTTPS）
- **后端**：Railway/Render（免费额度）

### 方案2：Vercel + Fly.io
- **前端**：Vercel
- **后端**：Fly.io（免费额度）

### 方案3：全栈部署到Vercel
- **前端+后端API**：都部署到Vercel（需要调整后端代码）

### 方案4：传统VPS部署
- **服务器**：阿里云/腾讯云/DigitalOcean等

---

## 🌟 方案1：Vercel + Railway（推荐）

### 步骤1：部署后端到Railway

1. **注册Railway账号**
   - 访问 https://railway.app
   - 使用GitHub账号登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的仓库

3. **配置环境变量**
   - 在Railway项目设置中添加环境变量：
     ```
     PORT=3001
     VOLCANO_API_KEY=你的API密钥
     VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
     VOLCANO_MODEL=你的模型端点ID
     FRONTEND_URL=https://你的前端域名.vercel.app
     ```

4. **部署**
   - Railway会自动检测到Node.js项目
   - 需要创建 `railway.json` 或修改 `package.json` 指定启动命令

5. **获取后端URL**
   - Railway会提供一个公网URL，如：`https://your-app.up.railway.app`
   - 记下这个URL，稍后配置前端

### 步骤2：部署前端到Vercel

1. **安装Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **在项目根目录创建 `vercel.json`**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "frontend/package.json",
         "use": "@vercel/static-build",
         "config": {
           "distDir": "dist"
         }
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "/frontend/$1"
       }
     ]
   }
   ```

3. **修改前端配置**
   - 在 `frontend` 目录创建 `.env.production`：
     ```env
     VITE_API_URL=https://your-backend.up.railway.app/api
     ```

4. **部署**
   ```bash
   cd frontend
   vercel --prod
   ```

5. **更新Railway的FRONTEND_URL**
   - 回到Railway，更新 `FRONTEND_URL` 为你的Vercel域名

---

## 🌟 方案2：Vercel + Render

### 部署后端到Render

1. **注册Render账号**
   - 访问 https://render.com
   - 使用GitHub账号登录

2. **创建Web Service**
   - 点击 "New +" → "Web Service"
   - 连接你的GitHub仓库
   - 设置：
     - **Name**: cloud-letter-backend
     - **Root Directory**: backend
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **配置环境变量**
   - 在Environment Variables中添加：
     ```
     PORT=3001
     VOLCANO_API_KEY=你的API密钥
     VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
     VOLCANO_MODEL=你的模型端点ID
     FRONTEND_URL=https://你的前端域名.vercel.app
     ```

4. **部署**
   - Render会自动部署
   - 获取后端URL：`https://your-app.onrender.com`

### 部署前端到Vercel

同方案1的步骤2。

---

## 🌟 方案3：全栈部署到Vercel（Serverless）

需要将后端改为Vercel Serverless Functions。

### 步骤1：创建API路由

在 `frontend` 目录创建 `api` 文件夹：

```bash
mkdir -p frontend/api/generate-letter
```

创建 `frontend/api/generate-letter/index.js`：

```javascript
import { generateLetter } from '../../../backend/config/volcano.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { parentInput, parentRole, childName } = req.body;
    
    if (!parentInput || !parentInput.trim()) {
      return res.status(400).json({ error: '请输入想对孩子说的话' });
    }

    const letter = await generateLetter(
      parentInput.trim(),
      parentRole || '爸爸',
      childName?.trim() || '宝贝'
    );

    return res.json({ success: true, data: { letter } });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: error.message });
  }
}
```

### 步骤2：修改前端API调用

修改 `frontend/src/components/CloudLetter.jsx`：

```javascript
const API_BASE_URL = '/api'; // 使用相对路径
```

### 步骤3：部署到Vercel

```bash
cd frontend
vercel --prod
```

---

## 🌟 方案4：VPS部署（传统方式）

### 使用PM2管理进程

1. **在服务器上安装依赖**
   ```bash
   # 安装Node.js和npm
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # 安装PM2
   sudo npm install -g pm2
   ```

2. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd "cloud letter"
   ```

3. **配置后端**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # 编辑.env文件
   ```

4. **启动后端**
   ```bash
   pm2 start server.js --name cloud-letter-backend
   pm2 save
   pm2 startup
   ```

5. **配置Nginx反向代理**
   ```nginx
   # /etc/nginx/sites-available/cloud-letter
   server {
       listen 80;
       server_name your-domain.com;

       # 前端
       location / {
           root /path/to/cloud-letter/frontend/dist;
           try_files $uri $uri/ /index.html;
       }

       # 后端API
       location /api {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **构建前端**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

7. **配置SSL（使用Let's Encrypt）**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## 🔧 通用配置说明

### 环境变量配置

**后端需要的环境变量：**
```env
PORT=3001
VOLCANO_API_KEY=你的火山方舟API密钥
VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
VOLCANO_MODEL=你的模型端点ID
FRONTEND_URL=https://你的前端域名
```

**前端需要的环境变量（生产环境）：**
```env
VITE_API_URL=https://你的后端API地址/api
```

### CORS配置

确保后端的 `FRONTEND_URL` 设置为你的前端实际域名。

### 安全检查

1. ✅ 确保 `.env` 文件不被提交到Git
2. ✅ 使用HTTPS（生产环境必须）
3. ✅ 设置合理的API限流
4. ✅ 定期更新依赖包

---

## 📝 推荐方案对比

| 方案 | 难度 | 成本 | 推荐度 |
|------|------|------|--------|
| Vercel + Railway | ⭐⭐ | 免费 | ⭐⭐⭐⭐⭐ |
| Vercel + Render | ⭐⭐ | 免费 | ⭐⭐⭐⭐ |
| Vercel全栈 | ⭐⭐⭐ | 免费 | ⭐⭐⭐ |
| VPS部署 | ⭐⭐⭐⭐ | 付费 | ⭐⭐⭐ |

---

## 🚀 快速开始（推荐方案）

1. **后端部署到Railway**
   - 连接GitHub仓库
   - 设置环境变量
   - 自动部署

2. **前端部署到Vercel**
   - 连接GitHub仓库
   - 设置构建命令：`cd frontend && npm install && npm run build`
   - 设置输出目录：`frontend/dist`
   - 设置环境变量：`VITE_API_URL`

3. **更新CORS**
   - 在Railway更新 `FRONTEND_URL` 为Vercel域名

完成！你的应用就可以公网访问了。

