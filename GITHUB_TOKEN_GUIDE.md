# GitHub Token 创建和使用指南 🔑

## 问题说明

GitHub从2021年8月开始不再支持密码认证，必须使用Personal Access Token。

## 📝 创建Personal Access Token

### 步骤1：访问Token设置页面

1. 打开浏览器，访问：https://github.com/settings/tokens
2. 或者：
   - 点击GitHub右上角头像
   - 选择 "Settings"
   - 左侧菜单找到 "Developer settings"
   - 点击 "Personal access tokens"
   - 选择 "Tokens (classic)"

### 步骤2：创建新Token

1. 点击 "Generate new token" → "Generate new token (classic)"
2. 填写Token信息：
   - **Note（备注）**: `cloud-letter-deploy`（可以填写任何描述）
   - **Expiration（过期时间）**: 
     - 选择 "90 days"（90天）
     - 或 "No expiration"（永不过期，不推荐）
   - **Select scopes（权限范围）**: 
     - ✅ **必须勾选**: `repo`（完整仓库访问权限）
       - 这会自动勾选所有repo相关权限
3. 滚动到底部，点击 **"Generate token"** 按钮

### 步骤3：复制Token

⚠️ **重要**：Token只显示一次，立即复制保存！

- Token格式类似：`ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
- 如果关闭页面，需要重新创建Token

## 🚀 使用Token推送代码

### 方法1：在推送时输入Token（推荐）

在终端执行推送命令，当提示输入密码时，**粘贴Token而不是密码**：

```bash
cd "/Users/alan/Documents/trae_projects/cloud letter"
git push -u origin main
```

提示：
```
Username for 'https://github.com': qumino2
Password for 'https://qumino2@github.com': [在这里粘贴Token]
```

**注意**：输入Token时不会显示字符（安全考虑），直接粘贴后按回车。

### 方法2：将Token保存到Git凭据（避免每次输入）

#### macOS（使用Keychain）：

```bash
# 推送时输入一次Token，Git会保存到Keychain
git push -u origin main
# 输入用户名：qumino2
# 输入密码：粘贴Token
```

以后推送时就不需要再输入了。

#### 或者使用Git凭据助手：

```bash
# 配置Git使用osxkeychain（macOS默认）
git config --global credential.helper osxkeychain

# 然后推送，输入Token一次
git push -u origin main
```

## ✅ 验证推送成功

推送成功后，你应该看到类似输出：

```
Enumerating objects: 27, done.
Counting objects: 100% (27/27), done.
Delta compression using up to 8 threads
Compressing objects: 100% (27/27), done.
Writing objects: 100% (27/27), done.
To https://github.com/qumino2/vibe-coding-cloud-letter.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

然后访问 https://github.com/qumino2/vibe-coding-cloud-letter 应该能看到所有文件。

## 🔄 如果Token过期了

如果Token过期，需要重新创建：
1. 访问 https://github.com/settings/tokens
2. 创建新Token
3. 更新保存的凭据（macOS会自动更新）

## 🛡️ 安全提示

- ✅ Token就像密码，不要分享给他人
- ✅ 不要将Token提交到代码仓库
- ✅ 如果Token泄露，立即在GitHub上删除它
- ✅ 定期更新Token（建议90天）

## ❓ 常见问题

### Q: 输入Token后还是403错误？
- 确认Token有 `repo` 权限
- 确认Token没有过期
- 尝试重新创建Token

### Q: 不想每次输入Token？
- 使用macOS的Keychain自动保存（见方法2）
- 或使用SSH方式（需要配置SSH密钥）

### Q: Token在哪里查看？
- 创建后只显示一次
- 如果忘记了，需要删除旧Token并创建新的
- 访问 https://github.com/settings/tokens 管理所有Token

---

**创建Token后，重新执行推送命令即可！** 🎉

