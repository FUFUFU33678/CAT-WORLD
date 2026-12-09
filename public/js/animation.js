/* ========================================
   CAT CARE 滾輪卡片動畫
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 確認 GSAP 成功載入
    if (typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined") {
        console.error("GSAP 載入失敗");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const carePin = document.querySelector("#care .care-pin");

    const stage = document.querySelector(
        "#care .care-card-stage"
    );

    const cards = gsap.utils.toArray("#care .care-card");

    if (!carePin || !stage || cards.length !== 4) return;

    const rotations = [-5, -2, 2, 5];

    const mm = gsap.matchMedia();

    // 桌機版
    mm.add(
        "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
        function () {

            carePin.classList.add("care-motion");

            // 取得導覽列高度
            function getNavHeight() {
                const nav = document.querySelector(".navbar");
                return nav ? nav.offsetHeight : 70;
            }

            stage.style.setProperty(
                "--care-nav-height",
                getNavHeight() + "px"
            );

            // 四張卡片的初始位置
            gsap.set(cards, {
            x: 180,
            y: 60,
            rotation: 15,
            autoAlpha: 0
            });

            // 建立滾輪時間軸
            const tl = gsap.timeline({

                scrollTrigger: {

                id: "care-scroll",

                trigger: carePin,

                start: () => "top " + (getNavHeight() + 10) + "px",

                end: "+=900",

                pin: true,

                    // 保留滾動空間
                    pinSpacing: true,

                    // 跟隨滾輪播放
                    scrub: true,

                    anticipatePin: 1,

                    invalidateOnRefresh: true,

                    markers: false
                }
            });

            // 第一張到第四張依序滑入
            cards.forEach(function (card, i) {

                tl.to(card, {
                    x: 0,
                    y: 0,
                    rotation: rotations[i],
                    autoAlpha: 1,
                    duration: 1,
                    ease: "none"
                });

            });

            // 最後保留完整排列的畫面
            tl.to({}, {
                duration: 0.5
            });

            console.log("CAT CARE 滾輪動畫已啟用");

            return function () {
                carePin.classList.remove("care-motion");
                stage.style.removeProperty("--care-nav-height");
            };

        }
    );

    // 手機及平板版
    mm.add(
        "(max-width: 991.98px) and (prefers-reduced-motion: no-preference)",
        function () {

            cards.forEach(function (card) {

                gsap.from(card, {
                    y: 40,
                    autoAlpha: 0,
                    duration: 0.8,

                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        once: true
                    }
                });

            });

        }
    );

    window.addEventListener("load", function () {
        ScrollTrigger.refresh();
    });

});