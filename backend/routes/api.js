import express from 'express';
import { generateLetter } from '../config/volcano.js';

const router = express.Router();

/**
 * POST /api/generate-letter
 * 生成家书
 * 
 * Body:
 * {
 *   "parentInput": "让他好好学习，别老玩手机",
 *   "parentRole": "爸爸",
 *   "childName": "宝贝"
 * }
 */
router.post('/generate-letter', async (req, res) => {
  try {
    const { parentInput, parentRole, childName } = req.body;

    // 参数验证
    if (!parentInput || !parentInput.trim()) {
      return res.status(400).json({
        success: false,
        error: '请输入想对孩子说的话'
      });
    }

    if (!parentRole) {
      return res.status(400).json({
        success: false,
        error: '请选择您的角色'
      });
    }

    if (!childName || !childName.trim()) {
      return res.status(400).json({
        success: false,
        error: '请输入孩子的称呼'
      });
    }

    // 调用AI生成家书
    const letter = await generateLetter(
      parentInput.trim(),
      parentRole,
      childName.trim()
    );

    res.json({
      success: true,
      data: {
        letter: letter
      }
    });
  } catch (error) {
    console.error('生成家书错误:', error);
    console.error('错误堆栈:', error.stack);
    res.status(500).json({
      success: false,
      error: error.message || '生成家书失败，请稍后重试'
    });
  }
});

/**
 * GET /api/health
 * 健康检查
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: '云端家书API服务运行正常',
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/test-config
 * 测试配置（不实际调用API，仅检查配置）
 */
router.get('/test-config', (req, res) => {
  const config = {
    hasApiKey: !!process.env.VOLCANO_API_KEY,
    hasModel: !!process.env.VOLCANO_MODEL,
    apiUrl: process.env.VOLCANO_API_URL || 'https://ark.cn-beijing.volces.com/api/v3',
    model: process.env.VOLCANO_MODEL || '未配置',
    apiKeyPrefix: process.env.VOLCANO_API_KEY ? process.env.VOLCANO_API_KEY.substring(0, 10) + '...' : '未配置'
  };
  
  res.json({
    success: true,
    config: config,
    message: config.hasApiKey && config.hasModel ? '配置完整' : '配置不完整，请检查.env文件'
  });
});

export default router;

