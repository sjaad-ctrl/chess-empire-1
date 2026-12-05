
document.addEventListener("DOMContentLoaded", () => {
    const sections = {
        lessons: {
            title: "تعليم الشطرنج",
            text: "تعلم الشطرنج من البداية وحتى المستويات المتقدمة.",
            list: ["القواعد الأساسية", "التكتيكات والاستراتيجيات", "النهايات وخطط اللعب"]
        },
        tournaments: {
            title: "البطولات والمنافسة",
            text: "تابع البطولات وشارك في منافسات Chess Empire.",
            list: ["البطولات العالمية", "منافسات المجتمع", "تحديات اللاعبين"]
        },
        community: {
            title: "مجتمع اللاعبين",
            text: "تواصل مع اللاعبين وتبادل الخبرات.",
            list: ["النقاشات الشطرنجية", "التحديات", "تبادل الخبرات"]
        },
        analysis: {
            title: "تحليل المباريات",
            text: "اكتشف أخطاءك وطوّر قراراتك أثناء اللعب.",
            list: ["تحليل النقلات", "اكتشاف الأخطاء", "دراسة الخطط"]
        },
        library: {
            title: "المكتبة التعليمية",
            text: "مصادر تساعدك على تطوير فهمك للشطرنج.",
            list: ["مقالات تعليمية", "كتب ومراجع", "شروحات ودروس"]
        },
        openings: {
            title: "الافتتاحيات",
            text: "تعرف على أشهر افتتاحيات الشطرنج.",
            list: ["الافتتاحيات المفتوحة", "الافتتاحيات المغلقة", "خطط الافتتاح"]
        }
    };

    const platforms = {
        discord: {
            title: "مجتمع Chess Empire على Discord",
            text: "انضم إلى مجتمعنا وشارك في النقاشات والبطولات.",
            link: "https://discord.gg/dMyAyAb6c",
            button: "الانضمام إلى Discord"
        },
        telegram: {
            title: "قناة Chess Empire على Telegram",
            text: "تابع الأخبار والتحديثات والمنشورات الشطرنجية.",
            link: "https://t.me/ChessEmpire0",
            button: "فتح قناة Telegram"
        }
    };

    const modal = document.getElementById("modal");
    const platformModal = document.getElementById("platformModal");
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");

    function closeAll() {
        modal?.classList.remove("show");
        platformModal?.classList.remove("show");
        nav?.classList.remove("active");
        document.body.style.overflow = "";
        menuBtn?.setAttribute("aria-expanded", "false");
    }

    // التعامل مع البطاقات بنظام موحد
    document.addEventListener("click", (event) => {
        const sectionCard = event.target.closest("[data-section]");
        const platformCard = event.target.closest("[data-platform]");

        if (sectionCard) {
            const data = sections[sectionCard.dataset.section];
            if (!data || !modal) return;

            document.getElementById("modalTitle").textContent = data.title;
            document.getElementById("modalText").textContent = data.text;

            const list = document.getElementById("modalList");
            list.replaceChildren();

            data.list.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                list.appendChild(li);
            });

            closeAll();
            modal.classList.add("show");
            document.body.style.overflow = "hidden";
            return;
        }

        if (platformCard) {
            const data = platforms[platformCard.dataset.platform];
            if (!data || !platformModal) return;

            document.getElementById("platformTitle").textContent = data.title;
            document.getElementById("platformText").textContent = data.text;

            const link = document.getElementById("platformLink");
            link.textContent = data.button;
            link.href = data.link;

            closeAll();
            platformModal.classList.add("show");
            document.body.style.overflow = "hidden";
            return;
        }

        if (event.target.closest("#closeModal") ||
            event.target.closest("#closePlatform")) {
            closeAll();
            return;
        }

        if (event.target === modal || event.target === platformModal) {
            closeAll();
            return;
        }

        if (event.target.closest("#menuBtn")) {
            nav?.classList.toggle("active");
            menuBtn?.setAttribute(
                "aria-expanded",
                String(nav?.classList.contains("active"))
            );
            return;
        }

        if (event.target.closest("#nav a")) {
            nav?.classList.remove("active");
            menuBtn?.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeAll();
    });
});
