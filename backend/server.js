import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// 中间件
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 请求日志
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API路由
app.use('/api', apiRoutes);

// 根路径
app.get('/', (req, res) => {
  res.json({
    name: '云端家书API',
    version: '1.0.0',
    message: '欢迎使用云端家书API服务',
    endpoints: {
      health: '/api/health',
      generateLetter: 'POST /api/generate-letter'
    }
  });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({
    success: false,
    error: '服务器内部错误'
  });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: '接口不存在'
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 云端家书API服务已启动`);
  console.log(`📍 服务地址: http://localhost:${PORT}`);
  console.log(`🌐 前端地址: ${FRONTEND_URL}`);
  console.log(`📝 API文档: http://localhost:${PORT}/`);
  
  // 检查环境变量
  if (!process.env.VOLCANO_API_KEY) {
    console.warn('⚠️  警告: VOLCANO_API_KEY 未配置，请检查 .env 文件');
  }
  if (!process.env.VOLCANO_MODEL) {
    console.warn('⚠️  警告: VOLCANO_MODEL 未配置，请检查 .env 文件');
  }
});

