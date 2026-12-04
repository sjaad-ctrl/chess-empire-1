
const sections = {
  lessons: {
    title: "تعليم الشطرنج",
    text: "ابدأ رحلتك من الأساسيات حتى تصل إلى فهم أعمق للعبة.",
    items: [
      "قواعد الشطرنج وحركة القطع",
      "الكش مات والتعادل",
      "التكتيكات والاستراتيجيات",
      "النهايات وكيفية التعامل معها"
    ]
  },

  tournaments: {
    title: "البطولات والمنافسة",
    text: "تابع البطولات وشارك في فعاليات المجتمع.",
    items: [
      "إعلانات البطولات",
      "أنظمة المنافسة",
      "قواعد المشاركة",
      "نتائج البطولات"
    ]
  },

  community: {
    title: "مجتمع اللاعبين",
    text: "تواصل مع لاعبين يشاركونك الاهتمام بالشطرنج.",
    items: [
      "النقاشات الشطرنجية",
      "المباريات الودية",
      "تبادل الخبرات",
      "مشاركة الإنجازات"
    ]
  },

  analysis: {
    title: "تحليل المباريات",
    text: "تعلم من مبارياتك وافهم أسباب قوة وضعف النقلات.",
    items: [
      "مراجعة النقلات",
      "اكتشاف الأخطاء",
      "تحليل الخطط",
      "تحسين مستواك"
    ]
  },

  library: {
    title: "المكتبة التعليمية",
    text: "مصادر متنوعة لتوسيع معرفتك بالشطرنج.",
    items: [
      "مقالات تعليمية",
      "تاريخ الشطرنج",
      "سير أبطال اللعبة",
      "مصادر ومراجع"
    ]
  },

  openings: {
    title: "الافتتاحيات",
    text: "تعرف على أشهر افتتاحيات الشطرنج وأفكارها.",
    items: [
      "الافتتاحيات المفتوحة",
      "الدفاعات الشهيرة",
      "خطط الأبيض والأسود",
      "أفكار وسط اللعب"
    ]
  }
};

const modal = document.getElementById("modal");
const title = document.getElementById("modalTitle");
const text = document.getElementById("modalText");
const list = document.getElementById("modalList");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const data = sections[card.dataset.section];

    title.textContent = data.title;
    text.textContent = data.text;
    list.innerHTML = "";

    data.items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    modal.classList.add("show");
  });
});

document.getElementById("closeModal").onclick = () => {
  modal.classList.remove("show");
};

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

document.getElementById("menuBtn").onclick = () => {
  document.getElementById("nav").classList.toggle("open");
};

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

const platformData = {
  discord: {
    title: "مجتمع Chess Empire على Discord",
    text: "مساحة تجمع لاعبي الشطرنج للنقاش والمنافسة والبطولات والتواصل.",
    link: "https://discord.gg/dMyAyAb6c",
    button: "انضم إلى سيرفر Discord"
  },

  telegram: {
    title: "قناة Chess Empire على Telegram",
    text: "تابع أخبار الشطرنج والبطولات والتاريخ والافتتاحيات والمنشورات التعليمية.",
    link: "https://t.me/ChessEmpire0",
    button: "افتح قناة Telegram"
  }
};

const platformModal = document.getElementById("platformModal");

document.querySelectorAll("[data-platform]").forEach(card => {
  card.addEventListener("click", () => {
    const data = platformData[card.dataset.platform];

    document.getElementById("platformTitle").textContent = data.title;
    document.getElementById("platformText").textContent = data.text;

    const link = document.getElementById("platformLink");
    link.href = data.link;
    link.textContent = data.button;

    platformModal.classList.add("show");
  });
});

document.getElementById("closePlatform").onclick = () => {
  platformModal.classList.remove("show");
};

platformModal.addEventListener("click", event => {
  if (event.target === platformModal) {
    platformModal.classList.remove("show");
  }
});
