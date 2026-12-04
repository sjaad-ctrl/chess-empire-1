
document.addEventListener("DOMContentLoaded", () => {

    // بيانات الأقسام
    const sections = {
        learning: {
            title: "تعليم الشطرنج",
            description: "مساحة لتعلم الشطرنج من الصفر وحتى المستويات المتقدمة، من خلال الدروس والشروحات والتدريبات العملية."
        },

        tournaments: {
            title: "البطولات والمنافسة",
            description: "تابع البطولات المحلية والعالمية، وشارك في منافسات Chess Empire وتحدى اللاعبين."
        },

        community: {
            title: "مجتمع اللاعبين",
            description: "انضم إلى مجتمع يجمع محبي الشطرنج، وتبادل الخبرات والأفكار وناقش المباريات مع اللاعبين."
        },

        analysis: {
            title: "تحليل المباريات",
            description: "تعرف على أخطائك ونقاط قوتك، وادرس النقلات والفرص التي ظهرت خلال مبارياتك."
        },

        library: {
            title: "المكتبة التعليمية",
            description: "مجموعة من المصادر والكتب والشروحات التي تساعدك على تطوير مستواك وفهم أسرار اللعبة."
        },

        openings: {
            title: "الافتتاحيات",
            description: "اكتشف أشهر افتتاحيات الشطرنج، وتعلم أفكارها وخططها وكيفية التعامل مع مختلف الردود."
        }
    };

    // عناصر نافذة الأقسام
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const closeModal = document.getElementById("closeModal");

    // فتح القسم
    document.querySelectorAll("[data-section]").forEach(card => {
        card.addEventListener("click", () => {
            const key = card.dataset.section;
            const section = sections[key];

            if (!section || !modal) return;

            modalTitle.textContent = section.title;
            modalDescription.textContent = section.description;

            modal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    // إغلاق نافذة الأقسام
    function hideModal() {
        if (!modal) return;
        modal.classList.remove("show");
        document.body.style.overflow = "";
    }

    closeModal?.addEventListener("click", hideModal);

    modal?.addEventListener("click", event => {
        if (event.target === modal) hideModal();
    });

    // بيانات المنصات
    const platforms = {
        discord: {
            title: "مجتمع Discord",
            description: "انضم إلى سيرفر Chess Empire، وتواصل مع اللاعبين وشارك في النقاشات والفعاليات.",
            link: "https://discord.gg/dMyAyAb6c",
            button: "الانضمام إلى Discord"
        },

        telegram: {
            title: "قناة Telegram",
            description: "تابع قناة Chess Empire للحصول على المنشورات والأخبار والمحتوى الخاص بالشطرنج.",
            link: "https://t.me/ChessEmpire0",
            button: "فتح قناة Telegram"
        }
    };

    const platformModal = document.getElementById("platformModal");
    const platformTitle = document.getElementById("platformTitle");
    const platformDescription = document.getElementById("platformDescription");
    const platformLink = document.getElementById("platformLink");
    const closePlatform = document.getElementById("closePlatform");

    // فتح نافذة المنصة
    document.querySelectorAll("[data-platform]").forEach(card => {
        card.addEventListener("click", () => {
            const key = card.dataset.platform;
            const platform = platforms[key];

            if (!platform || !platformModal) return;

            platformTitle.textContent = platform.title;
            platformDescription.textContent = platform.description;
            platformLink.textContent = platform.button;
            platformLink.href = platform.link;

            platformModal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    // إغلاق نافذة المنصات
    function hidePlatformModal() {
        if (!platformModal) return;
        platformModal.classList.remove("show");
        document.body.style.overflow = "";
    }

    closePlatform?.addEventListener("click", hidePlatformModal);

    platformModal?.addEventListener("click", event => {
        if (event.target === platformModal) {
            hidePlatformModal();
        }
    });

    // القائمة للموبايل
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    menuToggle?.addEventListener("click", () => {
        nav?.classList.toggle("active");
    });

    // إغلاق القائمة بعد الضغط على رابط
    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });

    // إغلاق النوافذ بزر Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideModal();
            hidePlatformModal();
            nav?.classList.remove("active");
        }
    });

});
