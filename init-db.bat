@echo off
chcp 65001 >nul
echo ========================================
echo   中轴织梦录 - 数据库初始化
echo ========================================
echo.
echo 正在初始化数据库...
echo 请确保 MySQL 服务已启动
echo 请确保 backend\.env 配置正确
echo.
cd backend
call npm run init-db
cd ..
echo.
pause
