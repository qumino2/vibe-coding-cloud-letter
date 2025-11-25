# 故障排除指南

## 常见问题

### 1. 生成家书失败：Request failed with status code 500

这是最常见的错误，通常表示火山方舟API调用失败。

#### 检查步骤：

1. **检查环境变量配置**
   ```bash
   # 访问测试端点
   curl http://localhost:3001/api/test-config
   ```
   
   确保返回的配置中 `hasApiKey` 和 `hasModel` 都为 `true`

2. **查看后端日志**
   
   后端控制台会输出详细的错误信息，包括：
   - HTTP状态码
   - API响应数据
   - 请求URL和参数
   
   根据日志中的错误信息进行排查

3. **验证API配置**
   
   - **VOLCANO_API_KEY**: 在火山方舟控制台创建API密钥
   - **VOLCANO_API_URL**: 根据你的地域选择正确的URL
     - 北京：`https://ark.cn-beijing.volces.com/api/v3`
     - 上海：`https://ark.cn-shanghai.volces.com/api/v3`
   - **VOLCANO_MODEL**: 创建模型服务端点后获取的端点ID（格式：`ep-xxxxx`）

4. **可能的解决方案**

   **方案A：检查API端点格式**
   ```env
   # 确保VOLCANO_MODEL是完整的端点ID
   VOLCANO_MODEL=ep-20241208123456-abcde
   ```

   **方案B：检查API URL**
   ```env
   # 根据你的地域选择正确的URL
   VOLCANO_API_URL=https://ark.cn-beijing.volces.com/api/v3
   ```

   **方案C：检查API密钥格式**
   - 确保API密钥没有多余的空格或换行
   - 确保API密钥完整且有效

   **方案D：查看火山方舟API文档**
   - 访问火山方舟官方文档，确认API调用格式
   - 检查是否需要额外的请求头或参数

### 2. API响应格式异常

如果API调用成功但无法解析响应内容，可能是响应格式与预期不符。

**解决方案：**
1. 查看后端日志中的完整API响应
2. 根据实际响应格式修改 `backend/config/volcano.js` 中的解析逻辑
3. 常见的响应格式：
   ```javascript
   // 格式1: OpenAI兼容格式
   response.data.choices[0].message.content
   
   // 格式2: 嵌套data格式
   response.data.data.choices[0].message.content
   
   // 格式3: 直接content字段
   response.data.content
   ```

### 3. 401 Unauthorized

**原因：** API密钥无效或格式错误

**解决方案：**
- 检查 `VOLCANO_API_KEY` 是否正确
- 确认API密钥没有过期
- 在火山方舟控制台重新生成API密钥

### 4. 404 Not Found

**原因：** 模型端点不存在或API URL错误

**解决方案：**
- 检查 `VOLCANO_MODEL` 是否正确
- 检查 `VOLCANO_API_URL` 是否匹配你的地域
- 在火山方舟控制台确认模型端点已创建

### 5. 网络超时

**原因：** 网络连接问题或API响应慢

**解决方案：**
- 检查网络连接
- 增加超时时间（已在代码中设置为60秒）
- 检查防火墙设置

## 调试技巧

### 1. 启用详细日志

后端已经内置了详细的错误日志，包括：
- 请求URL
- 请求头（隐藏敏感信息）
- 请求体
- 响应状态码
- 响应数据

### 2. 使用测试端点

访问 `http://localhost:3001/api/test-config` 检查配置状态

### 3. 直接测试API

使用curl测试火山方舟API：

```bash
curl -X POST https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "ep-xxxxx",
    "messages": [{"role": "user", "content": "你好"}],
    "max_tokens": 100
  }'
```

### 4. 检查火山方舟控制台

- 查看API调用记录
- 检查配额和限制
- 查看错误日志

## 获取帮助

如果以上方法都无法解决问题：

1. 查看后端控制台的完整错误日志
2. 访问火山方舟官方文档：https://www.volcengine.com/docs/82379
3. 联系火山方舟技术支持
4. 在项目GitHub仓库提交Issue，附上错误日志

