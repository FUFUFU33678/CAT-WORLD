// 載入環境變數
require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

// 三篇精選文章資料
const articles = [
    {
        title: "第一次養貓就上手！",
        category: "NEW CAT OWNERS",
        summary: "迎接新成員之前，你需要準備哪些東西？一起了解新手飼主必備的照顧知識。",
        image_url: "images/article-start.jpg",
        article_url: "https://www.spca.org.tw/post/instructions-for-raising-cats",
        source: "TSPCA",
        sort_order: 1
    },
    {
        title: "讀懂貓咪的肢體語言",
        category: "CAT BEHAVIOR",
        summary: "透過貓咪的耳朵、尾巴與肢體動作，了解牠們的情緒及行為。",
        image_url: "images/article-behavior.jpg",
        article_url: "https://catchattw.com/6666/",
        source: "貓談社",
        sort_order: 2
    },
    {
        title: "如何讓貓咪過得更快樂？",
        category: "DAILY LIFE",
        summary: "透過適當的遊戲、陪伴與生活環境，提升貓咪的生活品質。",
        image_url: "images/article-happy.jpg",
        article_url: "https://catchattw.com/10107/",
        source: "貓談社",
        sort_order: 3
    }
];

// 新增初始資料
async function seedArticles() {
    try {
        await client.connect();

        const db = client.db(process.env.DB_NAME);
        const collection = db.collection("articles");

        let added = 0;

        // 逐筆新增，避免重複寫入或覆蓋既有資料
        for (const article of articles) {
            const result = await collection.updateOne(
                { sort_order: article.sort_order },
                { $setOnInsert: article },
                { upsert: true }
            );

            added += result.upsertedCount;
        }

        const total = await collection.countDocuments();

        console.log("✅ 精選文章資料建立成功！");
        console.log("本次新增：" + added + " 筆");
        console.log("目前共有：" + total + " 篇文章");

    } catch (error) {
        console.error("❌ 資料建立失敗");
        console.error("錯誤類型：" + error.name);
        process.exitCode = 1;

    } finally {
        await client.close();
        console.log("資料庫連線已關閉");
    }
}

seedArticles();