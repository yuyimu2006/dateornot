# Supabase 持久化部署步骤

## 1. 创建 Supabase 项目
1. 打开 https://supabase.com/dashboard
2. New project
3. 设置项目名和数据库密码（记住这个密码）
4. 等项目创建完成

## 2. 找到连接串 DATABASE_URL
1. 进入项目 -> Settings -> Database
2. 找到 `Connection string`（URI）
3. 选择 `Transaction pooler` 或 `Direct connection`（优先 Transaction pooler）
4. 复制 URI，形如：

`postgresql://postgres.<ref>:<password>@aws-0-xx.pooler.supabase.com:6543/postgres`

## 3. 本地测试（可选）
在项目目录新建 `.env`（可参考 `.env.example`），填：

```env
PORT=3000
DATABASE_URL=<你的 Supabase 连接串>
```

然后启动：

```powershell
cd C:\Users\Yuyim\Desktop\dateornot
npm install
npm start
```

## 4. Render 配置
1. 打开 Render 服务 -> Environment
2. 新增环境变量：
   - `DATABASE_URL` = 你的 Supabase 连接串
3. 如果之前有 `DATA_DIR` 可以删除（已不再使用 SQLite）
4. 手动部署最新代码

## 5. 验证
部署成功后验证：
- 主页：`https://<你的服务域名>`
- JSON：`https://<你的服务域名>/api/submissions`
- CSV：`https://<你的服务域名>/api/submissions.csv`

## 6. 数据安全建议
- `DATABASE_URL` 只放在 Render 环境变量，不要写进仓库
- 如果需要限制谁能看 `/api/submissions`，下一步可加 Basic Auth
