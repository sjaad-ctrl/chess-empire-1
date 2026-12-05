
document.addEventListener("DOMContentLoaded", () => {

    // تفاصيل أقسام الإمبراطورية
    const sections = {
        lessons: {
            title: "تعليم الشطرنج",
            text: "تعلم الشطرنج من البداية وحتى المستويات المتقدمة.",
            list: [
                "القواعد الأساسية",
                "التكتيكات والاستراتيجيات",
                "النهايات وخطط اللعب"
            ]
        },

        tournaments: {
            title: "البطولات والمنافسة",
            text: "تابع البطولات وشارك في منافسات Chess Empire.",
            list: [
                "البطولات العالمية",
                "منافسات المجتمع",
                "تحديات اللاعبين"
            ]
        },

        community: {
            title: "مجتمع اللاعبين",
            text: "تواصل مع اللاعبين وتبادل الخبرات.",
            list: [
                "النقاشات الشطرنجية",
                "التحديات",
                "تبادل الخبرات"
            ]
        },

        analysis: {
            title: "تحليل المباريات",
            text: "اكتشف أخطاءك وطوّر قراراتك أثناء اللعب.",
            list: [
                "تحليل النقلات",
                "اكتشاف الأخطاء",
                "دراسة الخطط"
            ]
        },

        library: {
            title: "المكتبة التعليمية",
            text: "مصادر تساعدك على تطوير فهمك للشطرنج.",
            list: [
                "مقالات تعليمية",
                "كتب ومراجع",
                "شروحات ودروس"
            ]
        },

        openings: {
            title: "الافتتاحيات",
            text: "تعرف على أشهر افتتاحيات الشطرنج.",
            list: [
                "الافتتاحيات المفتوحة",
                "الافتتاحيات المغلقة",
                "خطط الافتتاح"
            ]
        }
    };

    // عناصر الصفحة
    const modal = document.getElementById("modal");
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");

    const modalTitle = document.getElementById("modalTitle");
    const modalText = document.getElementById("modalText");
    const modalList = document.getElementById("modalList");

    const closeModal = document.getElementById("closeModal");

    // إغلاق النوافذ والقائمة
    function closeAll() {
        modal?.classList.remove("show");
        nav?.classList.remove("active");

        document.body.style.overflow = "";

        menuBtn?.setAttribute("aria-expanded", "false");
    }

    // فتح تفاصيل الأقسام
    document.querySelectorAll("[data-section]").forEach(card => {

        card.addEventListener("click", () => {

            const key = card.dataset.section;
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

            closeAll();

            modal.classList.add("show");
            document.body.style.overflow = "hidden";

        });

    });

    // إغلاق نافذة الأقسام
    closeModal?.addEventListener("click", closeAll);

    modal?.addEventListener("click", event => {
        if (event.target === modal) {
            closeAll();
        }
    });

    // قائمة الهاتف
    menuBtn?.addEventListener("click", () => {

        nav?.classList.toggle("active");

        const isOpen = nav?.classList.contains("active");

        menuBtn.setAttribute(
            "aria-expanded",
            String(Boolean(isOpen))
        );

    });

    // إغلاق القائمة بعد اختيار رابط
    nav?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");

            menuBtn?.setAttribute("aria-expanded", "false");

        });

    });

    // إغلاق النافذة بزر Escape
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeAll();
        }

    });

});
