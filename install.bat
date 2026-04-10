@echo off
chcp 65001 >nul
echo ========================================
echo   中轴织梦录 - 项目启动脚本
echo ========================================
echo.

echo [1/4] 检查 Node.js 环境...
node -v >nul 2>&1
if errorlevel 1 (
    echo [错误] 请先安装 Node.js
    pause
    exit /b 1
)
echo Node.js 版本:
node -v
echo.

echo [2/4] 安装后端依赖...
cd backend
call npm install
if errorlevel 1 (
    echo [错误] 后端依赖安装失败
    pause
    exit /b 1
)
echo 后端依赖安装完成！
echo.

echo [3/4] 安装前端依赖...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo [错误] 前端依赖安装失败
    pause
    exit /b 1
)
echo 前端依赖安装完成！
cd ..
echo.

echo [4/4] 安装根目录依赖...
call npm install
echo.

echo ========================================
echo   安装完成！
echo ========================================
echo.
echo 接下来请执行以下步骤：
echo 1. 确保 MySQL 服务已启动
echo 2. 修改 backend\.env 中的数据库配置
echo 3. 运行 npm run init-db 初始化数据库
echo 4. 运行 npm start 启动项目
echo.
pause
