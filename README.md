# 酒店客房预订与退订系统

[99源码网 · 项目介绍](https://ym.maptoface.com/archives/52422) · [GitHub](https://github.com/ouyangxiaobai/hotel-room-reservation) · [Gitee](https://gitee.com/asdfasdasdfe/hotel-room-reservation)

房型、房间和预订记录分别管理。FangjianxinxiController 维护房间信息，FangjianyudingController 和 FangjiantuidingController 负责预订与取消，民宿信息由 MinsuxinxiController 管理。

## 原项目运行截图

以下界面来自项目的运行记录，初始化空库后需另行准备本地测试数据。

### 酒店登录页

![酒店登录页](docs/1.png)

### 房间资料

![房间资料](docs/2.png)

### 管理首页

![管理首页](docs/3.png)

## 初始化数据库

[SQL 脚本](schema.sql) 包含 15 张表的结构。请从仓库根目录启动 MySQL 客户端，使用独立的空库。

~~~sql
CREATE DATABASE hotelweb CHARACTER SET utf8mb4;
USE hotelweb;
SOURCE schema.sql;
~~~

## 部署应用

修改 [数据源](src/main/resources/application.yml)，使用 JDK 8 和 Maven 启动 com.SpringbootSchemaApplication。上下文为 `/springbootj470j`，默认端口 8080。前台页面从 [index.html](src/main/resources/front/front/index.html) 进入。在 [管理端](src/main/resources/admin/admin/package.json) 所在目录执行 `npm install` 和 `npm run serve`。核对前端请求前缀与后端上下文。 重置口令采用随机值，测试前请自行配置口令发放流程。

请勿将本机数据库口令提交到仓库。

## 功能检查

新增房型与测试客房，选择日期提交预订后核对后台记录。再办理退订，检查同一订单的状态变化。

## 许可与验证范围

自有代码采用 [MIT](LICENSE) 许可，第三方声明与许可保留。安装步骤根据源码和原目录整理，未完成部署测试。旧版框架仅建议在隔离的本地环境中使用。
