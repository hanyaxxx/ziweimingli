# 紫微命理 - 紫微斗数与八字算命网站

一个结合中国传统命理学的现代Web应用，提供紫微斗数和八字命理的在线测算服务。

## 功能特点

- 紫微斗数命盘分析
- 八字命理测算
- 详细的性格特质与人生运势分析
- 响应式设计，支持各种设备
- 深色/浅色模式切换
- 精美的动画效果和用户界面

## 技术栈

- React 18+
- TypeScript
- Tailwind CSS
- React Router
- Framer Motion (动画效果)
- Recharts (数据可视化)
- Vite (构建工具)

## 部署指南

您可以通过以下几种方式部署此应用：

### 方法一：使用 Vercel 一键部署

1. 访问 [Vercel](https://vercel.com/) 并登录您的账号

2. 点击 "New Project" 按钮
3. 选择 "Import Git Repository"
4. 粘贴您的代码仓库地址
5. 点击 "Import" 按钮
6. Vercel 会自动检测项目配置并部署

### 方法二：使用 Netlify 一键部署

1. 访问 [Netlify](https://www.netlify.com/) 并登录您的账号
2. 点击 "Add new site" 下拉菜单，选择 "Import an existing project"
3. 选择您的代码托管平台
4. 选择您的代码仓库
5. 点击 "Deploy site" 按钮
6. Netlify 会自动构建并部署您的应用

### 方法三：传统服务器部署

1. 确保您的服务器上已安装 Node.js (推荐 v16 或更高版本)
2. 克隆代码仓库到您的服务器
   ```
   git clone [您的代码仓库地址]
   ```
3. 安装依赖
   ```
   cd [项目文件夹]
   npm install
   # 或使用 pnpm
   pnpm install
   ```
4. 构建项目
   ```
   npm run build
   # 或
   pnpm build
   ```
5. 部署构建产物
   构建完成后，您可以使用任何静态文件服务器来提供 `dist` 目录中的文件，例如：
   ```
   # 使用 serve 工具
   npm install -g serve
   serve -s dist -p 80
   ```

## 本地开发

如果您想在本地开发此项目，请按照以下步骤操作：

1. 克隆代码仓库
   ```
   git clone [您的代码仓库地址]
   ```
2. 安装依赖
   ```
   cd [项目文件夹]
   npm install
   # 或
   pnpm install
   ```
3. 启动开发服务器
   ```
   npm run dev
   # 或
   pnpm dev
   ```
4. 打开浏览器访问 `http://localhost:3000`

## 注意事项

- 本应用仅供娱乐参考，非专业命理指导
- 所有个人信息仅用于本次测算，不会外泄
- 部署时请确保遵循相关法律法规，特别是在数据隐私方面

## License

MIT