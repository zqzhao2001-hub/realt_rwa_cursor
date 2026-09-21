#!/bin/bash
# RealE 服务器自动重启脚本
# 当服务器被系统内存压力杀掉时自动恢复

cd "$(dirname "$0")"

echo "🏠 RealE Server Watchdog 已启动"
echo "   按 Ctrl+C 停止"
echo ""

while true; do
  echo "[$(date '+%H:%M:%S')] 启动服务器..."
  NODE_OPTIONS="--max-old-space-size=512" npx next start --port 3000 2>&1 &
  SERVER_PID=$!

  # 等待进程结束
  wait $SERVER_PID
  EXIT_CODE=$?

  if [ $EXIT_CODE -eq 0 ]; then
    echo "[$(date '+%H:%M:%S')] 服务器正常退出"
    break
  else
    echo "[$(date '+%H:%M:%S')] 服务器崩溃 (exit=$EXIT_CODE)，2秒后重启..."
    sleep 2
  fi
done
