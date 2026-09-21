#!/bin/bash
# RealE 一键部署脚本（Ubuntu/Debian 2核2G 服务器）
# 使用方法：将项目上传到服务器后运行 bash deploy.sh

set -e

echo "========================================="
echo "  RealE 部署脚本"
echo "========================================="

# 1. 安装 Node.js 20
echo "[1/7] 安装 Node.js..."
if ! command -v node &> /dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
echo "  Node: $(node -v)"
echo "  NPM: $(npm -v)"

# 2. 安装系统依赖
echo "[2/7] 安装系统依赖..."
sudo apt-get update -qq
sudo apt-get install -y build-essential python3

# 3. 安装项目依赖
echo "[3/7] 安装项目依赖..."
npm install

# 4. 生成 Prisma Client
echo "[4/7] 生成 Prisma Client..."
npx prisma generate

# 5. 初始化数据库
echo "[5/7] 初始化数据库..."
npx prisma db push
npx tsx prisma/seed.ts

# 6. 构建项目
echo "[6/7] 构建生产版本..."
npm run build

# 7. 安装 PM2 进程管理
echo "[7/7] 配置 PM2..."
sudo npm install -g pm2

# 启动服务
pm2 delete reale 2>/dev/null || true
pm2 start npm --name "reale" -- start
pm2 save
pm2 startup | tail -1 | bash 2>/dev/null || true

echo ""
echo "========================================="
echo "  部署完成！"
echo "  访问: http://$(hostname -I | awk '{print $1}'):3000"
echo "  管理: pm2 logs reale"
echo "  重启: pm2 restart reale"
echo "========================================="
