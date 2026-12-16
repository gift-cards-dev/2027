// 1. عداد البداية من 0 إلى 10 ثم من 10 إلى 0
const loaderNumber = document.getElementById("loaderNumber");
const loaderBar = document.getElementById("loaderBar");
const loaderStatus = document.getElementById("loaderStatus");
const preloader = document.getElementById("preloader");
const mainContent = document.getElementById("mainContent");

let count = 0;
let direction = "up";

const counterInterval = setInterval(() => {
  loaderNumber.textContent = count;

  if (direction === "up") {
    loaderBar.style.width = `${count * 10}%`;
    if (count < 10) {
      count++;
    } else {
      direction = "down";
      loaderStatus.textContent = "جاهزين نبدأ 2027 سوا ♥";
    }
  } else {
    loaderBar.style.width = `${count * 10}%`;
    if (count > 0) {
      count--;
    } else {
      clearInterval(counterInterval);
      setTimeout(() => {
        preloader.classList.add("fade-out");
        mainContent.classList.remove("hidden");
        burstHearts(18);
      }, 400);
    }
  }
}, 130);

// 2. بيانات الجوابات التفاعلية
const lettersData = [
  {
    tag: "رسالة طبطبة • 2027",
    title: "لما تحسي إن اليوم طويل أو متعب",
    body: "افتكري دايمًا إن مهما كان اليوم تقيل أو مليان تفاصيل، في حد هنا شايف تعبك ومقدّره، وبيفرح لما يسمع صوتك أو يشوفك بخير. وجودك في حياتي بيطمني، وربنا يجعل 2027 سنة جبر خاطر وراحة بال ليكي في كل خطوة."
  },
  {
    tag: "من القلب • 2027",
    title: "مكانك اللي مفيش حد ياخده",
    body: "في ناس بتعدي في حياتنا مرور الكرام، وفي ناس بتبقى هي الحياة نفسها. وجودك معايا فرق في كل حاجة، في نظرتي للأيام، وفي إحساسي بالأمان. أحلى قرار وأجمل صدفة إني داخل 2027 وإنتِ جنبي."
  },
  {
    tag: "أحلامنا الجاية • 2027",
    title: "سنة جديدة وأيام أحلى مستنيانا",
    body: "2027 مش مجرد سنة جديدة بنعدّيها، دي صفحة بيضا هنملاها ضحك، وذكريات حلوة، ونجاحات نفرح بيها سوا. كل ما أفكر في اللي جاي، أول صورة بتيجي في بالي هي إننا بنعدّي كل حاجة إيد في إيد."
  },
  {
    tag: "سرّ صغير • 2027",
    title: "حاجة لازم تعرفيها دايمًا",
    body: "لو رجع بيا الزمن مية مرة، هختار نفس البداية ونفس الطريق اللي جابك لحياتي. شكرًا على وجودك، على طيبتك، وعلى إنك مخليّة الدنيا أهدى وأجمل بكتير. كل سنة وإنتِ معايا."
  }
];

const letterModal = document.getElementById("letterModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".envelope-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.letter);
    const item = lettersData[idx];
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.body;
    letterModal.classList.add("open");
    letterModal.setAttribute("aria-hidden", "false");
    burstHearts(12);
  });
});

closeModal.addEventListener("click", () => {
  letterModal.classList.remove("open");
  letterModal.setAttribute("aria-hidden", "true");
});

letterModal.addEventListener("click", (e) => {
  if (e.target === letterModal) {
    letterModal.classList.remove("open");
    letterModal.setAttribute("aria-hidden", "true");
  }
});

// 3. كبسولة اختيارات 2027
const choicesMessages = {
  coffee: "اتفقنا! أول خروجة في 2027 هتكون قهوة هادية وكلام من القلب من غير ما نبص في الساعة ☕♥",
  laugh: "أحلى اختيار! 2027 لازم تبتدي بضحكة تطلع من القلب وتنسّينا أي تعب فات 😂✨",
  dream: "وعد! في 2027 هنشجع بعض نوصل لأكبر أهدافنا ونحتفل بكل نجاح سوا 🌟💪",
  surprise: "مفاجأة 2027 اتحجزت خلاص.. استعدي لحاجة حلوة تفرح قلبك من غير أي مناسبة 🎁♥"
};

const choiceResult = document.getElementById("choiceResult");
document.querySelectorAll(".choice-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    choiceResult.textContent = choicesMessages[btn.dataset.choice];
    burstHearts(10);
  });
});

// 4. قلوب متطايرة في الخلفية وعند الضغط
const floatingBg = document.getElementById("floatingBg");
const symbols = ["♥", "✨", "❀", "♡"];

function createParticle() {
  const span = document.createElement("span");
  span.className = "float-particle";
  span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  span.style.left = `${Math.random() * 100}%`;
  span.style.fontSize = `${14 + Math.random() * 18}px`;
  const duration = 6 + Math.random() * 6;
  span.style.animationDuration = `${duration}s`;
  floatingBg.appendChild(span);

  setTimeout(() => span.remove(), duration * 1000);
}

setInterval(createParticle, 700);

function burstHearts(count = 15) {
  for (let i = 0; i < count; i++) {
    setTimeout(createParticle, i * 70);
  }
}

document.getElementById("loveRainBtn").addEventListener("click", () => burstHearts(25));
document.getElementById("celebrateBtn").addEventListener("click", () => burstHearts(35));