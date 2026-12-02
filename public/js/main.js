/* ==========================================
   CAT BREEDS 貓咪分類篩選功能
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 找到貓咪品種與毛色區塊
    const breedsSection = document.querySelector("#breeds");

    // 如果沒有這個區塊，就停止執行
    if (!breedsSection) return;

    // 取得所有分類按鈕
    const filterButtons = breedsSection.querySelectorAll(
        ".breeds-filter-btn"
    );

    // 只取得卡片外層欄位，避免選到其他區塊
    const cardColumns = breedsSection.querySelectorAll(
        ".row-breeds > [data-category]"
    );

    // 分類篩選函式
    function filterCats(category) {

        // 切換按鈕的選中狀態
        filterButtons.forEach(function (button) {

            const isActive = button.dataset.filter === category;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);
        });

        // 判斷每張卡片是否符合分類
        cardColumns.forEach(function (column) {

            const catCategory = column.dataset.category;

            if (category === "all" || catCategory === category) {

                // 顯示符合分類的卡片
                column.classList.remove("d-none");

            } else {

                // 隱藏不符合分類的卡片
                column.classList.add("d-none");

            }
        });
    }

    // 監聽每個分類按鈕的點擊事件
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const category = button.dataset.filter;

            filterCats(category);

        });
    });

    // 網頁載入時，預設顯示全部卡片
    filterCats("all");

});
/* ========================================
   貓咪詳細介紹 Modal 功能
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 建立四種貓咪的詳細資料
    const catData = {

        // 英國短毛貓
        british: {
            chinese: "英國短毛貓",
            english: "British Shorthair",
            type: "品種",
            image: "images/british-shorthair.png",
            shape: "具有圓潤的臉型、結實的體格、圓形大眼睛及濃密柔軟的短毛。",
            personality: "常見個性較為沉穩、獨立，但每隻貓咪的性格仍有差異。",
            color: "藍灰色、白色、黑色、奶油色、銀色及虎斑等。",
            care: "定期梳理毛髮，提供均衡飲食、適量活動及定期健康檢查。"
        },

        // 布偶貓
        ragdoll: {
            chinese: "布偶貓",
            english: "Ragdoll",
            type: "品種",
            image: "images/ragdoll.png",
            shape: "體型較大，擁有藍色眼睛、柔軟的半長毛及色點花紋。",
            personality: "許多布偶貓具有溫和、親人的特質，但仍需尊重個別貓咪的喜好。",
            color: "海豹色、藍色、巧克力色、淡紫色等色點，另有不同白斑花紋。",
            care: "定期梳毛以減少毛髮打結，提供遊戲空間，並留意心臟健康。"
        },

        // 橘貓
        orange: {
            chinese: "橘貓",
            english: "Orange Cat",
            type: "毛色",
            image: "images/orange-cat.png",
            shape: "具有橘色毛髮，通常帶有虎斑紋路。橘貓是一種毛色類型，而非獨立品種。",
            personality: "個性因遺傳、成長環境及生活經驗而異，不能單靠毛色判斷。",
            color: "橘色虎斑、橘白相間及不同深淺的橘色。",
            care: "依照年齡及健康狀況提供適當飲食、遊戲活動與定期健康檢查。"
        },

        // 米克斯
        mixed: {
            chinese: "米克斯",
            english: "Mixed Breed",
            type: "混種",
            image: "images/mixed-cat.png",
            shape: "通常指非特定純種血統的貓咪，具有多樣的體型、臉型與毛髮特徵。",
            personality: "每隻貓咪都有獨特的性格，與遺傳、成長環境及生活經驗有關。",
            color: "黑白、三花、虎斑、玳瑁、橘色及其他多種毛色。",
            care: "依照個別貓咪的需求提供飲食、清潔、安全環境與定期健康照護。"
        }

    };

    // 取得共用 Modal 視窗
    const catModal = document.getElementById("catDetailModal");

    // 如果找不到視窗，就停止執行
    if (!catModal) return;

    // 當 Modal 即將開啟時執行
    catModal.addEventListener("show.bs.modal", function (event) {

        // 取得使用者點擊的按鈕
        const button = event.relatedTarget;

        if (!button) return;

        // 取得按鈕的 data-cat 屬性
        const catKey = button.dataset.cat;

        // 找到對應的貓咪資料
        const cat = catData[catKey];

        if (!cat) return;

        // 更新視窗標題
        document.getElementById("catDetailModalLabel")
            .textContent = cat.chinese + "｜詳細介紹";

        // 更新貓咪照片
        document.getElementById("modalCatImage").src = cat.image;
        document.getElementById("modalCatImage").alt = cat.chinese;

        // 更新中英文名稱
        document.getElementById("modalCatChinese")
            .textContent = cat.chinese;

        document.getElementById("modalCatEnglish")
            .textContent = cat.english;

        // 更新貓咪類型
        document.getElementById("modalCatType")
            .textContent = cat.type;

        // 更新外型特徵
        document.getElementById("modalDescriptionShape")
            .textContent = cat.shape;

        // 更新常見性格
        document.getElementById("modalDescriptionPersonality")
            .textContent = cat.personality;

        // 更新常見毛色
        document.getElementById("modalDescriptionColor")
            .textContent = cat.color;

        // 更新照顧重點
        document.getElementById("modalDescriptionCare")
            .textContent = cat.care;

    });

});