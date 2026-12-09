// ============================================
// CAT WORLD｜喵星人研究所
// Express 後端伺服器
// ============================================

// 1. 載入套件
const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

// 2. 建立 Express
const app = express();

const PORT = Number(process.env.PORT || 3000);
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;

let client;
let db;
let collection;
let server;

// ============================================
// 3. 健康檢查 API
// ============================================

app.get("/api/health", async (req, res) => {
    try {
        // 實際測試資料庫連線
        await db.command({ ping: 1 });

        res.json({
            status: "ok",
            message: "伺服器運作正常",
            database: "connected",
            uptime: Math.floor(process.uptime())
        });

    } catch (error) {
        res.status(503).json({
            status: "error",
            message: "資料庫連線異常"
        });
    }
});

// ============================================
// 4. 精選文章 API
// ============================================

app.get("/api/articles", async (req, res) => {
    try {
        const articles = await collection
            .find({})
            .sort({ sort_order: 1 })
            .toArray();

        res.json({
            success: true,
            message: "文章查詢成功",
            count: articles.length,
            data: articles
        });

    } catch (error) {
        console.error("文章查詢失敗：" + error.name);

        res.status(500).json({
            success: false,
            message: "文章讀取失敗"
        });
    }
});

// ============================================
// 5. 提供前端靜態網頁
// ============================================

app.use(
    express.static(path.join(__dirname, "public"))
);

// 找不到頁面的錯誤處理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "找不到該路徑"
    });
});

// ============================================
// 6. 連接資料庫並啟動伺服器
// ============================================

async function startServer() {
    try {
        // 檢查環境變數
        if (!MONGODB_URI || !DB_NAME) {
            throw new Error("缺少環境變數");
        }

        // 建立資料庫連線
        client = new MongoClient(MONGODB_URI, {
            serverSelectionTimeoutMS: 10000
        });

        await client.connect();

        db = client.db(DB_NAME);

        await db.command({ ping: 1 });

        collection = db.collection("articles");

        const total = await collection.countDocuments();

        console.log("✅ MongoDB 連線成功！");
        console.log("資料庫名稱：" + DB_NAME);
        console.log("目前文章數量：" + total);

        // 資料庫成功連線後才啟動伺服器
        server = app.listen(PORT, "0.0.0.0", () => {
            console.log("==========================");
            console.log("🐱 CAT WORLD 啟動成功！");
            console.log("==========================");
            console.log(`首頁：http://localhost:${PORT}`);
            console.log(`文章：http://localhost:${PORT}/api/articles`);
            console.log(`健康檢查：http://localhost:${PORT}/api/health`);
        });

        server.on("error", async (error) => {
            console.error("伺服器啟動失敗：" + error.code);
            await client.close();
            process.exitCode = 1;
        });

    } catch (error) {
        console.error("❌ 伺服器啟動失敗");
        console.error("錯誤類型：" + error.name);
        console.error("請檢查環境變數及資料庫連線");

        if (client) {
            await client.close();
        }

        process.exitCode = 1;
    }
}

// ============================================
// 7. 安全關閉伺服器
// ============================================

function shutdown() {
    console.log("\n正在關閉伺服器...");

    if (server) {
        server.close(async () => {
            if (client) {
                await client.close();
            }

            console.log("資料庫連線已關閉");
            process.exit(0);
        });
    }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// 啟動程式
startServer();