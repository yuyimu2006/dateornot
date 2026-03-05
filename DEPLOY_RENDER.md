# DateOrNot 部署步骤（Render）

## 0. 前置准备
- 一个 GitHub 账号
- 一个 Render 账号
- 你的项目代码已在本机：`C:\Users\Yuyim\Desktop\dateornot`

## 1. 本地确认可运行
在终端执行：

```powershell
cd C:\Users\Yuyim\Desktop\dateornot
npm install
npm start
```

浏览器打开：`http://localhost:3000`

确认流程可走通后，按 `Ctrl + C` 停掉服务。

## 2. 推送到 GitHub
在项目目录执行：

```powershell
git init
git add .
git commit -m "init dateornot"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```

> 如果你本机没有 git，请先安装 Git for Windows。

## 3. 在 Render 创建 Web Service
1. 登录 Render Dashboard
2. 点 `New` -> `Web Service`
3. 选择你的 GitHub 仓库
4. 配置：
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`

## 4. 配置环境变量
在该服务的 `Environment` 中新增：
- `DATA_DIR` = `/var/data`

## 5. 配置持久磁盘（关键）
在服务设置里添加 Persistent Disk：
- Mount Path: `/var/data`
- Size: 1GB 或更高

> 没有持久盘时，重启/重部署后 SQLite 数据可能丢失。

## 6. 部署并验证
部署完成后会得到一个公网地址，例如：
- `https://your-app.onrender.com`

验证接口：
- 提交页：`https://your-app.onrender.com`
- 查看 JSON：`https://your-app.onrender.com/api/submissions`
- 下载 CSV：`https://your-app.onrender.com/api/submissions.csv`

## 7. 你将拿到的数据
每条提交会保存：
- `initialDecision`（yes/no）
- `primaryChoice`（go_out / it_takes_two / both）
- `outdoorChoice`（forest / grassland）
- `email`
- `note`
- `journey`（完整点击过程 + 时间）
- `createdAt`

## 8. 常见问题
1. 页面可以打开，但提交失败
- 打开浏览器开发者工具看 `Network`，确认 `POST /api/submissions` 返回是否 201。

2. 数据突然清空
- 大概率没挂持久磁盘，或 `DATA_DIR` 没设为 `/var/data`。

3. 想只让你自己能看数据
- 可以下一步加一个简单密码保护（Basic Auth）给 `/api/submissions` 和 `/api/submissions.csv`。
