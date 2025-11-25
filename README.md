# 云端家书 ✉️

> 把你的牵挂，变成孩子能感受到的温暖

一个帮助留守儿童父母表达爱意的全栈应用。通过AI技术，将父母简短的话语转化为温暖、真诚、有画面感的家书。

## 🌟 项目背景

### 父母端的困境
- 工作忙碌，只能在下班后短暂联系
- 不善言辞，电话里除了"吃了吗""听话""好好学习"就没话说了
- 想表达关心，但说出来的话总是变成唠叨或指责
- 错过孩子的日常，不知道孩子最近在经历什么

### 孩子端的困境
- 觉得父母不理解自己，不想说
- 想分享的事情很多，但父母总是很忙
- 渴望被看见、被认可，而不只是被问成绩
- 久而久之，习惯了报喜不报忧，甚至什么都不报

## 🚀 快速开始

### 前置要求

- Node.js 18+ 
- npm 或 yarn
- 火山方舟API密钥（访问 [火山方舟控制台](https://console.volcengine.com/ark) 获取）

### 安装步骤

1. **克隆项目**
```bash
cd "cloud letter"
```

2. **安装后端依赖**
```bash
cd backend
npm install
```

3. **配置后端环境变量**
```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的火山方舟API配置：
```env
PORT=3001
VOLCANO_API_KEY=your_volcano_api_key_here
VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
VOLCANO_MODEL=ep-20241208123456-abcde
FRONTEND_URL=http://localhost:5173
```

**如何获取火山方舟API配置：**
- 访问 [火山方舟控制台](https://console.volcengine.com/ark)
- 创建API密钥，获取 `VOLCANO_API_KEY`
- 创建模型服务端点，获取 `VOLCANO_MODEL`（格式如：`ep-20241208123456-abcde`）
- `VOLCANO_API_URL` 根据你的地域选择：
  - 北京：`https://ark.cn-beijing.volces.com/api/v3`
  - 上海：`https://ark.cn-shanghai.volces.com/api/v3`
  - 其他地域请参考火山方舟文档

4. **安装前端依赖**
```bash
cd ../frontend
npm install
```

5. **启动开发服务器**

**终端1 - 启动后端：**
```bash
cd backend
npm run dev
```

**终端2 - 启动前端：**
```bash
cd frontend
npm run dev
```

6. **访问应用**

打开浏览器访问：http://localhost:5173

## 📁 项目结构

```
cloud-letter/
├── backend/                 # 后端API服务
│   ├── server.js           # Express服务器入口
│   ├── routes/
│   │   └── api.js          # API路由
│   ├── config/
│   │   └── volcano.js      # 火山方舟API集成
│   ├── package.json
│   └── .env.example        # 环境变量示例
│
├── frontend/               # 前端React应用
│   ├── src/
│   │   ├── App.jsx         # 主应用组件
│   │   ├── components/
│   │   │   └── CloudLetter.jsx  # 核心组件
│   │   ├── main.jsx        # 入口文件
│   │   └── index.css       # 样式文件
│   ├── index.html
│   ├── package.json
│   └── vite.config.js      # Vite配置
│
├── .gitignore
└── README.md
```

## 🔧 API接口

### POST /api/generate-letter

生成家书

**请求体：**
```json
{
  "parentInput": "让他好好学习，别老玩手机",
  "parentRole": "爸爸",
  "childName": "宝贝"
}
```

**响应：**
```json
{
  "success": true,
  "data": {
    "letter": "宝贝，爸爸今天下班的路上一直在想你。\n\n我知道学习有时候挺累的..."
  }
}
```

### GET /api/health

健康检查接口

## 🛠️ 技术栈

### 后端
- **Node.js** + **Express** - 服务器框架
- **Axios** - HTTP客户端
- **dotenv** - 环境变量管理

### 前端
- **React** - UI框架
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架

### AI服务
- **火山方舟大模型API** - 文本生成

## 📝 使用示例

1. **选择角色**：选择你是爸爸、妈妈、爷爷等
2. **输入称呼**：输入孩子的称呼（如：宝贝、小明）
3. **输入内容**：输入你想对孩子说的话，哪怕只是一句话
4. **生成家书**：点击"生成家书"按钮，AI会将你的话扩展成温暖的家书
5. **复制使用**：复制生成的家书，可以通过微信、短信等方式发送给孩子

## 🔒 安全提示

- ⚠️ **不要将 `.env` 文件提交到Git仓库**
- ⚠️ **妥善保管你的API密钥**
- ⚠️ **生产环境请使用HTTPS**

## 🔧 故障排除

### 问题：生成家书失败，返回500错误

**可能原因和解决方案：**

1. **API配置错误**
   - 检查 `.env` 文件中的 `VOLCANO_API_KEY` 和 `VOLCANO_MODEL` 是否正确
   - 访问 `http://localhost:3001/api/test-config` 检查配置状态

2. **API端点URL错误**
   - 确认 `VOLCANO_API_URL` 是否正确
   - 北京：`https://ark.cn-beijing.volces.com/api/v3`
   - 上海：`https://ark.cn-shanghai.volces.com/api/v3`
   - 其他地域请参考火山方舟文档

3. **模型端点格式错误**
   - `VOLCANO_MODEL` 应该是完整的端点ID，格式如：`ep-20241208123456-abcde`
   - 在火山方舟控制台创建模型服务端点后获取

4. **API认证方式问题**
   - 查看后端日志中的详细错误信息
   - 确认API密钥格式正确
   - 某些情况下可能需要使用不同的认证头格式

5. **查看详细错误日志**
   - 后端控制台会输出详细的错误信息，包括：
     - HTTP状态码
     - API响应数据
     - 请求URL和参数
   - 根据日志信息调整配置

**调试步骤：**

1. 检查配置：
```bash
curl http://localhost:3001/api/test-config
```

2. 查看后端日志：
   - 后端控制台会显示详细的API调用错误信息
   - 包括请求URL、请求头、请求体和响应数据

3. 测试API连接：
   - 使用curl或Postman直接测试火山方舟API
   - 参考火山方舟官方文档的API调用示例

### 问题：CORS错误

- 检查 `FRONTEND_URL` 配置是否与前端实际地址一致
- 确保后端允许前端域名的跨域请求

### 问题：API响应格式异常

- 查看后端日志中的完整API响应
- 根据实际响应格式调整 `backend/config/volcano.js` 中的解析逻辑

## 🚢 部署到公网

详细的部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

### 快速部署（推荐：Vercel + Railway）

**后端部署到Railway：**
1. 访问 https://railway.app，使用GitHub登录
2. 创建新项目，连接你的GitHub仓库
3. 设置Root Directory为 `backend`
4. 配置环境变量（见下方）
5. Railway会自动部署并提供公网URL

**前端部署到Vercel：**
1. 访问 https://vercel.com，使用GitHub登录
2. 导入你的GitHub仓库
3. 设置：
   - Framework Preset: Other
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Output Directory: `dist`
4. 添加环境变量：`VITE_API_URL=https://你的railway后端地址/api`
5. 部署完成！

**环境变量配置：**

后端（Railway）：
```env
PORT=3001
VOLCANO_API_KEY=你的API密钥
VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
VOLCANO_MODEL=你的模型端点ID
FRONTEND_URL=https://你的vercel域名.vercel.app
```

前端（Vercel）：
```env
VITE_API_URL=https://你的railway后端地址/api
```

### 其他部署方案

- **Vercel + Render**: 见 [DEPLOYMENT.md](./DEPLOYMENT.md)
- **VPS部署**: 见 [DEPLOYMENT.md](./DEPLOYMENT.md)
- **全栈Vercel**: 见 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 💝 致谢

感谢所有为留守儿童心理健康付出努力的人们。

---

**用AI的力量，让爱更好地传达 💕**

