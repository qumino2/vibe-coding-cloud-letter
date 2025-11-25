# GitHub 设置指南 📦

在部署到Railway和Vercel之前，需要先将代码推送到GitHub。

## 📋 步骤1：在GitHub创建仓库

1. **访问GitHub**
   - 打开 https://github.com
   - 登录你的账号

2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - 填写仓库信息：
     - **Repository name**: `cloud-letter`（或你喜欢的名字）
     - **Description**: 云端家书 - 帮助留守儿童父母表达爱意
     - **Visibility**: 选择 Public 或 Private
     - **不要**勾选 "Initialize this repository with a README"（我们已经有了）
   - 点击 "Create repository"

3. **复制仓库URL**
   - GitHub会显示仓库URL，格式如：
     - HTTPS: `https://github.com/你的用户名/cloud-letter.git`
     - SSH: `git@github.com:你的用户名/cloud-letter.git`
   - **复制这个URL，下一步会用到**

## 📋 步骤2：推送代码到GitHub

在终端中执行以下命令：

```bash
# 1. 进入项目目录（如果还没进入）
cd "/Users/alan/Documents/trae_projects/cloud letter"

# 2. 添加远程仓库（替换为你的GitHub仓库URL）
git remote add origin https://github.com/你的用户名/cloud-letter.git

# 3. 重命名分支为main（GitHub默认使用main）
git branch -M main

# 4. 推送代码到GitHub
git push -u origin main
```

**如果提示输入用户名和密码：**
- 用户名：你的GitHub用户名
- 密码：需要使用 **Personal Access Token**（不是GitHub密码）
- 如何创建Token：见下方说明

## 🔑 创建GitHub Personal Access Token

如果GitHub要求使用Token而不是密码：

1. **访问GitHub设置**
   - 打开 https://github.com/settings/tokens
   - 或：GitHub头像 → Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **创建新Token**
   - 点击 "Generate new token" → "Generate new token (classic)"
   - 填写信息：
     - **Note**: `cloud-letter-deploy`
     - **Expiration**: 选择过期时间（或No expiration）
     - **Scopes**: 勾选 `repo`（完整仓库访问权限）
   - 点击 "Generate token"

3. **复制Token**
   - **重要**：Token只显示一次，立即复制保存
   - 在推送代码时，密码处粘贴这个Token

## ✅ 验证推送成功

推送完成后：

1. **刷新GitHub仓库页面**
   - 应该能看到所有文件
   - 包括 `backend/`、`frontend/`、`README.md` 等

2. **确认重要文件已推送**
   - ✅ `backend/package.json`
   - ✅ `frontend/package.json`
   - ✅ `README.md`
   - ✅ `.gitignore`
   - ✅ `vercel.json`
   - ✅ `railway.json`

3. **确认敏感文件未推送**
   - ❌ `.env` 文件（应该在.gitignore中）
   - ❌ `node_modules/` 目录

## 🚀 下一步：部署

代码推送到GitHub后，就可以开始部署了：

1. **查看快速部署指南**
   - 打开 `QUICK_DEPLOY.md`
   - 按照步骤部署到Railway和Vercel

2. **部署时会用到**
   - GitHub仓库URL
   - 确保仓库是Public或你有访问权限

## 🔄 后续更新代码

以后修改代码后，推送更新：

```bash
# 1. 查看修改的文件
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述你的修改"

# 4. 推送到GitHub
git push

# Railway和Vercel会自动检测到更新并重新部署！
```

## ❓ 常见问题

### Q: 推送时提示 "remote origin already exists"？
```bash
# 查看当前远程仓库
git remote -v

# 如果需要更新URL
git remote set-url origin https://github.com/你的用户名/cloud-letter.git
```

### Q: 推送时提示认证失败？
- 确认使用了Personal Access Token而不是密码
- 确认Token有 `repo` 权限
- 尝试使用SSH方式（需要配置SSH密钥）

### Q: 如何查看是否推送成功？
- 访问你的GitHub仓库页面
- 应该能看到所有项目文件

---

**完成推送后，就可以开始部署了！** 🎉

