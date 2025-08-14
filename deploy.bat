@echo off
echo ========================================
echo AI期刊投稿跟踪系统 - 快速部署脚本
echo ========================================
echo.

echo 正在检查Git状态...
git status

echo.
echo 请选择操作：
echo 1. 推送到GitHub (首次部署)
echo 2. 更新并推送代码
echo 3. 查看部署状态
echo 4. 退出
echo.

set /p choice=请输入选择 (1-4): 

if "%choice%"=="1" goto first_deploy
if "%choice%"=="2" goto update_deploy
if "%choice%"=="3" goto check_status
if "%choice%"=="4" goto exit
goto invalid_choice

:first_deploy
echo.
echo 首次部署到GitHub...
echo 请确保您已经：
echo 1. 在GitHub上创建了仓库
echo 2. 配置了远程仓库地址
echo.
set /p remote_url=请输入GitHub仓库URL: 
git remote add origin %remote_url%
git branch -M main
git push -u origin main
echo.
echo 首次部署完成！
echo 请访问您的GitHub仓库页面
echo 然后按照DEPLOY.md中的说明进行在线部署
goto end

:update_deploy
echo.
echo 更新并推送代码...
git add .
set /p commit_msg=请输入提交信息: 
git commit -m "%commit_msg%"
git push origin main
echo.
echo 代码已推送到GitHub！
echo 如果配置了自动部署，应用将自动更新
goto end

:check_status
echo.
echo 检查部署状态...
echo Git状态：
git status
echo.
echo 最近提交：
git log --oneline -5
echo.
echo 远程仓库：
git remote -v
goto end

:invalid_choice
echo.
echo 无效选择，请重新运行脚本
goto end

:exit
echo.
echo 退出部署脚本
goto end

:end
echo.
echo 按任意键退出...
pause > nul
