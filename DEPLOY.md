# 部署指南

## 部署选项

### 1. Vercel (推荐 - 免费且简单)

#### 步骤：
1. 访问 [Vercel](https://vercel.com) 并注册账号
2. 点击 "New Project"
3. 导入你的GitHub仓库
4. 选择 "Node.js" 框架
5. 点击 "Deploy"

#### 优势：
- 完全免费
- 自动HTTPS
- 全球CDN
- 自动部署

### 2. Heroku (免费额度已取消)

#### 步骤：
1. 访问 [Heroku](https://heroku.com) 并注册账号
2. 安装 Heroku CLI
3. 运行以下命令：
```bash
heroku create your-app-name
git push heroku main
```

### 3. Railway (推荐 - 有免费额度)

#### 步骤：
1. 访问 [Railway](https://railway.app) 并注册账号
2. 点击 "New Project"
3. 选择 "Deploy from GitHub repo"
4. 选择你的仓库
5. 自动部署

## 本地部署

### 1. 克隆仓库
```bash
git clone https://github.com/your-username/ai-journal-tracker.git
cd ai-journal-tracker
```

### 2. 安装依赖
```bash
npm install
```

### 3. 启动服务器
```bash
npm start
```

### 4. 访问应用
- 主应用：http://localhost:3000
- 二维码页面：http://localhost:3000/qr

## 环境变量配置

### 生产环境
```bash
NODE_ENV=production
JWT_SECRET=your-secret-key-change-this
```

### 本地开发
```bash
NODE_ENV=development
JWT_SECRET=dev-secret-key
```

## 域名配置

### 自定义域名
1. 在部署平台配置自定义域名
2. 更新 `public/qr.html` 中的GitHub链接
3. 更新README.md中的链接

### SSL证书
- Vercel: 自动配置
- Heroku: 自动配置
- Railway: 自动配置

## 监控和维护

### 日志查看
- Vercel: Dashboard > Functions > Logs
- Heroku: `heroku logs --tail`
- Railway: Dashboard > Deployments > Logs

### 性能监控
- 使用部署平台提供的监控工具
- 定期检查应用性能

## 故障排除

### 常见问题

1. **部署失败**
   - 检查 `package.json` 中的脚本配置
   - 确保所有依赖都已安装

2. **应用无法访问**
   - 检查端口配置
   - 确认防火墙设置

3. **Socket.IO连接失败**
   - 检查CORS配置
   - 确认WebSocket支持

### 联系支持
- 创建GitHub Issue
- 查看部署平台文档

## 更新部署

### 自动部署
- 推送代码到GitHub主分支
- 部署平台会自动重新部署

### 手动部署
```bash
git add .
git commit -m "Update deployment"
git push origin main
```

## 安全注意事项

1. **更改JWT密钥**
   - 在生产环境中使用强密钥
   - 定期更换密钥

2. **环境变量**
   - 不要在代码中硬编码敏感信息
   - 使用环境变量管理配置

3. **HTTPS**
   - 确保生产环境使用HTTPS
   - 配置安全头部

## 备份策略

### 数据备份
- 定期导出CSV数据
- 备份用户配置

### 代码备份
- 使用Git版本控制
- 定期推送到远程仓库
