// ============================================
// CAT WORLD｜精選文章 Vue.js 動態串接
// ============================================

(function () {

    // 確認 Vue 已載入
    if (typeof Vue === "undefined") {
        console.error("Vue.js 尚未載入");
        return;
    }

    // 確認文章容器存在
    const container = document.querySelector(
        "#vue-articles-container"
    );

    if (!container) return;

    Vue.createApp({

        // 1. 資料狀態
        data() {
            return {
                articles: [],
                loading: true,
                error: ""
            };
        },

        // 2. 掛載後讀取資料庫
        mounted() {
            this.fetchArticles();
        },

        // 3. 功能方法
        methods: {

            async fetchArticles() {

                this.loading = true;
                this.error = "";

                try {

                    // 呼叫 Express API
                    const response = await fetch(
                        "/api/articles"
                    );

                    if (!response.ok) {
                        throw new Error("HTTP 請求失敗");
                    }

                    const result = await response.json();

                    // 確認回傳資料格式
                    if (
                        !result ||
                        result.success !== true ||
                        !Array.isArray(result.data)
                    ) {
                        throw new Error("文章資料格式錯誤");
                    }

                    // 儲存資料庫文章
                    this.articles = result.data;

                    console.log(
                        "精選文章載入成功：" +
                        this.articles.length + " 篇"
                    );

                } catch (error) {

                    console.error("文章載入失敗", error);

                    this.error = "文章暫時無法載入，請稍後再試。";

                } finally {

                    this.loading = false;

                }
            },

            // 確認外部網址是否合法
            isValidUrl(url) {
                try {
                    const parsed = new URL(url);

                    return (
                        parsed.protocol === "https:" ||
                        parsed.protocol === "http:"
                    );

                } catch {
                    return false;
                }
            }
        },

        // 4. 動態文章 HTML
        template: `

            <!-- 載入中 -->
            <div v-if="loading"
                 class="featured-status"
                 role="status">

                <p>正在載入精選文章...</p>

            </div>

            <!-- 載入失敗 -->
            <div v-else-if="error"
                 class="featured-status"
                 role="alert">

                <p>{{ error }}</p>

                <button
                    type="button"
                    class="featured-article-toggle"
                    @click="fetchArticles">
                    重新載入
                </button>

            </div>

            <!-- 無文章 -->
            <div v-else-if="articles.length === 0"
                 class="featured-status">

                <p>目前尚無精選文章。</p>

            </div>

            <!-- 動態文章卡片 -->
            <template v-else>

                <article
                    v-for="article in articles"
                    :key="article._id"
                    :data-article-id="article.sort_order"
                    class="featured-article">

                    <!-- 文章圖片 -->
                    <div class="featured-article-image">

                        <img
                            :src="article.image_url"
                            :alt="article.title"
                            class="featured-article-img">

                    </div>

                    <!-- 文章分類 -->
                    <div class="featured-article-category">

                        <span class="featured-category-label">
                            {{ article.category }}
                        </span>

                    </div>

                    <!-- 文章標題 -->
                    <h3 class="featured-article-title">
                        {{ article.title }}
                    </h3>

                    <!-- 文章摘要 -->
                    <div class="featured-article-summary">

                        <p class="featured-article-excerpt">
                            {{ article.summary }}
                        </p>

                    </div>

                    <!-- 外部連結及來源 -->
                    <div class="featured-article-details">

                        <a
                            v-if="isValidUrl(article.article_url)"
                            :href="article.article_url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="featured-article-toggle">

                            閱讀文章 ↗

                        </a>

                        <p v-else>
                            文章連結暫時無法使用
                        </p>

                        <p class="featured-source">
                            文章來源：{{ article.source }}
                        </p>

                    </div>

                </article>

            </template>

        `

    }).mount(container);

})();