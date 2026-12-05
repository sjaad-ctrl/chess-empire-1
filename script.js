
document.addEventListener("DOMContentLoaded", function () {

    // الأقسام ومعلوماتها
    const sections = {
        lessons: {
            title: "تعليم الشطرنج",
            text: "تعلم الشطرنج من البداية وحتى المستويات المتقدمة، وطوّر مهاراتك خطوة بخطوة.",
            list: [
                "قواعد الشطرنج الأساسية",
                "التكتيكات والاستراتيجيات",
                "النهايات وخطط اللعب"
            ]
        },

        tournaments: {
            title: "البطولات والمنافسة",
            text: "تابع عالم البطولات وشارك في منافسات مجتمع Chess Empire.",
            list: [
                "البطولات العالمية",
                "منافسات المجتمع",
                "تحديات اللاعبين"
            ]
        },

        community: {
            title: "مجتمع اللاعبين",
            text: "مجتمع يجمع محبي الشطرنج لتبادل الخبرات والتواصل وتطوير المستوى.",
            list: [
                "النقاشات الشطرنجية",
                "التحديات بين الأعضاء",
                "التواصل وتبادل الخبرات"
            ]
        },

        analysis: {
            title: "تحليل المباريات",
            text: "اكتشف أخطاءك وتعلم كيف تحسن قراراتك أثناء اللعب.",
            list: [
                "تحليل النقلات",
                "اكتشاف الأخطاء",
                "دراسة الخطط والفرص"
            ]
        },

        library: {
            title: "المكتبة التعليمية",
            text: "مكتبة تحتوي على مصادر تعليمية تساعدك على تطوير فهمك للشطرنج.",
            list: [
                "مقالات تعليمية",
                "كتب ومراجع شطرنجية",
                "شروحات ودروس"
            ]
        },

        openings: {
            title: "الافتتاحيات",
            text: "تعرف على الافتتاحيات المشهورة وأفكارها وخططها الأساسية.",
            list: [
                "الافتتاحيات المفتوحة",
                "الافتتاحيات المغلقة",
                "خطط الافتتاح وأفكاره"
            ]
        }
    };

    // عناصر نافذة الأقسام
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modalTitle");
    const modalText = document.getElementById("modalText");
    const modalList = document.getElementById("modalList");
    const closeModal = document.getElementById("closeModal");

    // فتح الأقسام
    document.querySelectorAll("[data-section]").forEach(card => {
        card.addEventListener("click", function () {

            const key = this.dataset.section;
            const data = sections[key];

            if (!data || !modal) return;

            modalTitle.textContent = data.title;
            modalText.textContent = data.text;

            modalList.replaceChildren();

            data.list.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                modalList.appendChild(li);
            });

            modal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    // إغلاق نافذة الأقسام
    function closeSectionModal() {
        modal?.classList.remove("show");
        document.body.style.overflow = "";
    }

    closeModal?.addEventListener("click", closeSectionModal);

    modal?.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeSectionModal();
        }
    });

    // المنصات
    const platforms = {
        discord: {
            title: "مجتمع Chess Empire على Discord",
            text: "انضم إلى مجتمعنا على Discord، وتواصل مع اللاعبين وشارك في النقاشات والبطولات.",
            link: "https://discord.gg/dMyAyAb6c",
            button: "الانضمام إلى Discord"
        },

        telegram: {
            title: "قناة Chess Empire على Telegram",
            text: "تابع قناة الإمبراطورية للحصول على الأخبار والتحديثات والمنشورات الشطرنجية.",
            link: "https://t.me/ChessEmpire0",
            button: "فتح قناة Telegram"
        }
    };

    const platformModal = document.getElementById("platformModal");
    const platformTitle = document.getElementById("platformTitle");
    const platformText = document.getElementById("platformText");
    const platformLink = document.getElementById("platformLink");
    const closePlatform = document.getElementById("closePlatform");

    // فتح المنصات
    document.querySelectorAll("[data-platform]").forEach(card => {
        card.addEventListener("click", function () {

            const key = this.dataset.platform;
            const data = platforms[key];

            if (!data || !platformModal) return;

            platformTitle.textContent = data.title;
            platformText.textContent = data.text;
            platformLink.textContent = data.button;
            platformLink.href = data.link;

            platformModal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    // إغلاق نافذة المنصات
    function closePlatformModal() {
        platformModal?.classList.remove("show");
        document.body.style.overflow = "";
    }

    closePlatform?.addEventListener("click", closePlatformModal);

    platformModal?.addEventListener("click", function (event) {
        if (event.target === platformModal) {
            closePlatformModal();
        }
    });

    // قائمة الهاتف
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");

    menuBtn?.addEventListener("click", function () {
        nav?.classList.toggle("active");

        const isOpen = nav?.classList.contains("active");
        menuBtn.setAttribute(
            "aria-expanded",
            String(Boolean(isOpen))
        );
    });

    // إغلاق القائمة عند اختيار رابط
    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            nav.classList.remove("active");
            menuBtn?.setAttribute("aria-expanded", "false");
        });
    });

    // إغلاق النوافذ بزر Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSectionModal();
            closePlatformModal();
            nav?.classList.remove("active");
            menuBtn?.setAttribute("aria-expanded", "false");
        }
    });

});
