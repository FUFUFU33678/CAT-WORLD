// 載入 .env 環境變數
require("dotenv").config();

// 載入 MongoDB 套件
const { MongoClient } = require("mongodb");

// 取得資料庫連線網址
const uri = process.env.MONGODB_URI;

// 建立 MongoDB 客戶端
const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000
});

// 測試資料庫連線
async function testConnection() {
    try {
        await client.connect();

        const db = client.db(process.env.DB_NAME);

        await db.command({ ping: 1 });

        console.log("✅ MongoDB 資料庫連線成功！");
        console.log("資料庫名稱：" + db.databaseName);

    } catch (error) {
        console.error("❌ 資料庫連線失敗");
        console.error("錯誤類型：" + error.name);
        console.error("錯誤原因：" + error.message);
        console.error("錯誤代碼：" + error.code);
        process.exitCode = 1;

    } finally {
        await client.close();
        console.log("資料庫連線已關閉");
    }
}

testConnection();