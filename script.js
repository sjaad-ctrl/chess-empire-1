
document.addEventListener("DOMContentLoaded", () => {

  // بيانات أقسام Chess Empire
  const sections = {
    lessons: {
      title: "تعليم الشطرنج",
      text: "تعلم الشطرنج من القواعد الأساسية إلى المستويات المتقدمة.",
      list: [
        "القواعد الأساسية وحركة القطع",
        "التكتيكات الشطرنجية",
        "الاستراتيجيات والخطط",
        "النهايات الشطرنجية"
      ]
    },

    tournaments: {
      title: "البطولات والمنافسة",
      text: "تعرف على البطولات وشارك في المنافسات الشطرنجية.",
      list: [
        "بطولات العالم",
        "البطولات الدولية",
        "منافسات Chess Empire",
        "تحديات اللاعبين"
      ]
    },

    community: {
      title: "مجتمع اللاعبين",
      text: "مكان يجمع محبي الشطرنج لتبادل الخبرات والتواصل.",
      list: [
        "النقاشات الشطرنجية",
        "التحديات بين اللاعبين",
        "تبادل الخبرات",
        "فعاليات المجتمع"
      ]
    },

    analysis: {
      title: "تحليل المباريات",
      text: "حلل مبارياتك واكتشف أخطاءك لتحسين مستواك.",
      list: [
        "تحليل النقلات",
        "اكتشاف الأخطاء",
        "التعرف على أفضل النقلات",
        "تطوير الخطط"
      ]
    },

    library: {
      title: "المكتبة التعليمية",
      text: "مجموعة من المصادر والمواد المفيدة للاعبين.",
      list: [
        "مقالات شطرنجية",
        "كتب ومراجع",
        "دروس تعليمية",
        "مصادر تطوير المستوى"
      ]
    },

    openings: {
      title: "الافتتاحيات",
      text: "اكتشف أشهر افتتاحيات الشطرنج وتعلم أفكارها.",
      list: [
        "الافتتاحيات المفتوحة",
        "الافتتاحيات المغلقة",
        "الدفاعات الشهيرة",
        "أفكار وخطط الافتتاح"
      ]
    }
  };

  // شعارات المنصات بصيغة SVG
  const discordSVG = `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="5" width="90" height="90" rx="25" fill="#5865F2"/>
      <path d="M69 29c-6-3-12-5-19-5s-13 2-19 5c-7 10-10 21-9 34 6 5 12 8 19 9l4-6-7-3 2-2c7 3 15 3 22 0l2 2-7 3 4 6c7-1 13-4 19-9 1-13-2-24-11-34z" fill="white"/>
      <circle cx="39" cy="52" r="5" fill="#5865F2"/>
      <circle cx="61" cy="52" r="5" fill="#5865F2"/>
    </svg>
  `;

  const telegramSVG = `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#26A5E4"/>
      <path d="M23 48 74 28c3-1 5 1 4 4L69 75c-1 4-3 5-6 3L47 66 39 74c-2 2-4 1-4-2l2-14 31-24-38 20-12-4c-4-1-4-4 1-6z" fill="white"/>
    </svg>
  `;

  // بيانات المنصات
  const platforms = {
    discord: {
      title: "مجتمع Chess Empire على Discord",
      text: "انضم إلى مجتمعنا على Discord وشارك في النقاشات والبطولات وتواصل مع بقية اللاعبين.",
      link: "https://discord.gg/dMyAyAb6c",
      button: "الانضمام إلى Discord",
      icon: discordSVG
    },

    telegram: {
      title: "قناة Chess Empire على Telegram",
      text: "تابع أخبار الإمبراطورية والتحديثات والمنشورات والمحتوى الشطرنجي.",
      link: "https://t.me/ChessEmpire0",
      button: "فتح قناة Telegram",
      icon: telegramSVG
    }
  };

  // عناصر الصفحة
  const modal = document.getElementById("modal");
  const platformModal = document.getElementById("platformModal");

  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalList = document.getElementById("modalList");

  const platformTitle = document.getElementById("platformTitle");
  const platformText = document.getElementById("platformText");
  const platformIcon = document.getElementById("platformIcon");
  const platformLink = document.getElementById("platformLink");

  const closeModalBtn = document.getElementById("closeModal");
  const closePlatformBtn = document.getElementById("closePlatform");

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  // إغلاق النوافذ
  function closeModals() {
    modal.classList.remove("show");
    platformModal.classList.remove("show");

    modal.setAttribute("aria-hidden", "true");
    platformModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  // فتح نافذة القسم
  function openSection(key) {
    const data = sections[key];

    if (!data) return;

    modalTitle.textContent = data.title;
    modalText.textContent = data.text;

    modalList.replaceChildren();

    data.list.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });

    closeModals();

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  // فتح نافذة المنصة
  function openPlatform(key) {
    const data = platforms[key];

    if (!data) return;

    platformTitle.textContent = data.title;
    platformText.textContent = data.text;
    platformIcon.innerHTML = data.icon;

    platformLink.href = data.link;
    platformLink.textContent = data.button;

    closeModals();

    platformModal.classList.add("show");
    platformModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  // النقر على البطاقات
  document.addEventListener("click", event => {

    const sectionCard = event.target.closest("[data-section]");
    const platformCard = event.target.closest("[data-platform]");

    if (sectionCard) {
      openSection(sectionCard.dataset.section);
      return;
    }

    if (platformCard) {
      openPlatform(platformCard.dataset.platform);
      return;
    }

    if (
      event.target === modal ||
      event.target === platformModal
    ) {
      closeModals();
      return;
    }

    if (
      event.target.closest("#closeModal") ||
      event.target.closest("#closePlatform")
    ) {
      closeModals();
      return;
    }

    // زر قائمة الهاتف
    if (event.target.closest("#menuBtn")) {
      nav.classList.toggle("active");

      menuBtn.setAttribute(
        "aria-expanded",
        String(nav.classList.contains("active"))
      );

      return;
    }

    // إغلاق القائمة بعد اختيار رابط
    if (event.target.closest("#nav a")) {
      nav.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // دعم فتح البطاقات بلوحة المفاتيح
  document.addEventListener("keydown", event => {

    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target.matches("[data-section], [data-platform]")
    ) {
      event.preventDefault();
      event.target.click();
    }

    if (event.key === "Escape") {
      closeModals();

      nav.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // أزرار إغلاق النوافذ
  closeModalBtn.addEventListener("click", closeModals);
  closePlatformBtn.addEventListener("click", closeModals);

});
