"use client";

import { useState } from "react";

const whatsappNumber = "972595248974";
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "مرحباً، أرغب بالاستفسار عن الدروس الخصوصية والتقوية في اللغة الإنجليزية."
)}`;

const lessons = [
  {
    id: 1,
    category: "Grammar",
    categoryAr: "القواعد",
    title: "First Conditional – الجملة الشرطية الأولى",
    description: "تعرف على استخدام الجملة الشرطية الأولى للتعبير عن الاحتمالات والنتائج المستقبلية.",
    level: "متوسط",
    duration: "5 دقائق",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
    intro: "نستخدم First Conditional للتحدث عن موقف محتمل في المستقبل والنتيجة التي ستحدث إذا تحقق هذا الموقف.",
    sections: [
      {
        heading: "القاعدة",
        text: "If + Present Simple, Will + Base Verb",
        examples: ["If you study hard, you will pass.", "If it rains, I will stay home."]
      },
      {
        heading: "متى نستخدمها؟",
        text: "نستخدمها عندما نتحدث عن شرط يمكن أن يتحقق في المستقبل ونتيجة محتملة مترتبة عليه.",
        examples: ["If I have time, I will visit you.", "If she practices, she will improve."]
      },
      {
        heading: "ملاحظة مهمة",
        text: "لا نستخدم Will مباشرة بعد If في صيغة First Conditional.",
        examples: ["Correct: If he comes, I will call you.", "Incorrect: If he will come, I will call you."]
      }
    ]
  },
  {
    id: 2,
    category: "Grammar",
    categoryAr: "القواعد",
    title: "Present Simple – المضارع البسيط",
    description: "تعلم تكوين الجمل في المضارع البسيط واستخداماته في الحياة اليومية.",
    level: "مبتدئ",
    duration: "7 دقائق",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    intro: "نستخدم Present Simple للتعبير عن العادات والحقائق والأشياء التي تحدث بشكل متكرر.",
    sections: [
      {
        heading: "تكوين الجملة",
        text: "Subject + Verb + Complement",
        examples: ["I study English.", "They play football."]
      },
      {
        heading: "مع He / She / It",
        text: "نضيف غالباً s أو es إلى الفعل.",
        examples: ["She works every day.", "He watches TV."]
      },
      {
        heading: "النفي والسؤال",
        text: "نستخدم Do وDoes في النفي والسؤال.",
        examples: ["I don't like coffee.", "Does he speak English?"]
      }
    ]
  },
  {
    id: 3,
    category: "Vocabulary",
    categoryAr: "المفردات",
    title: "Daily English Vocabulary – مفردات يومية",
    description: "مجموعة من الكلمات الإنجليزية المهمة التي تحتاجها في المحادثات اليومية.",
    level: "مبتدئ",
    duration: "4 دقائق",
    image: "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800",
    intro: "تعلم الكلمات اليومية يساعدك على تكوين جمل والتحدث باللغة الإنجليزية بثقة أكبر.",
    sections: [
      {
        heading: "كلمات يومية",
        text: "احفظ الكلمات التالية وحاول استخدامها في جمل من إنشائك.",
        examples: ["Beautiful = جميل", "Important = مهم", "Improve = يطوّر / يحسّن", "Opportunity = فرصة"]
      },
      {
        heading: "أمثلة في جمل",
        text: "استخدم الكلمات في سياقها الصحيح لتسهيل حفظها.",
        examples: ["This is a beautiful day.", "English is important.", "I want to improve my English."]
      }
    ]
  },
  {
    id: 4,
    category: "Grammar",
    categoryAr: "القواعد",
    title: "Future Simple – المستقبل البسيط",
    description: "تعرف على استخدام Will للتحدث عن الأحداث والقرارات المستقبلية.",
    level: "متوسط",
    duration: "6 دقائق",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800",
    intro: "نستخدم Future Simple للتعبير عن الأحداث المستقبلية والتوقعات والقرارات.",
    sections: [
      {
        heading: "تكوين الجملة",
        text: "Subject + Will + Base Verb",
        examples: ["I will travel tomorrow.", "She will help you."]
      },
      {
        heading: "النفي",
        text: "نستخدم Will not أو الاختصار Won't.",
        examples: ["I won't be late.", "He will not forget."]
      },
      {
        heading: "السؤال",
        text: "نبدأ السؤال بـ Will.",
        examples: ["Will you come tomorrow?", "Will she join us?"]
      }
    ]
  },
  {
    id: 5,
    category: "Reading",
    categoryAr: "القراءة",
    title: "Improve Your Reading – تطوير القراءة",
    description: "تعرف على خطوات عملية تساعدك على فهم النصوص الإنجليزية.",
    level: "جميع المستويات",
    duration: "5 دقائق",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
    intro: "القراءة المستمرة من أهم الطرق لتطوير اللغة الإنجليزية وزيادة المفردات.",
    sections: [
      {
        heading: "اقرأ يومياً",
        text: "خصص وقتاً يومياً لقراءة نصوص قصيرة تناسب مستواك.",
        examples: ["Short stories", "News articles", "Simple English texts"]
      },
      {
        heading: "تعلم من السياق",
        text: "حاول فهم معنى الكلمة من الجملة قبل الرجوع إلى القاموس.",
        examples: ["اقرأ الجملة كاملة.", "حدد الكلمات التي تعرفها.", "استنتج معنى الكلمات الجديدة."]
      }
    ]
  },
  {
    id: 6,
    category: "Tips",
    categoryAr: "نصائح",
    title: "5 Tips to Learn English – نصائح للتعلم",
    description: "خمس نصائح عملية تساعدك على تحسين مستواك في اللغة الإنجليزية.",
    level: "الجميع",
    duration: "3 دقائق",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    intro: "تعلم اللغة يحتاج إلى الاستمرار والممارسة، وليس إلى حفظ القواعد فقط.",
    sections: [
      {
        heading: "نصائح مهمة",
        text: "اجعل اللغة الإنجليزية جزءاً من روتينك اليومي.",
        examples: [
          "اقرأ باللغة الإنجليزية يومياً.",
          "استمع إلى محتوى باللغة الإنجليزية.",
          "تعلم خمس كلمات جديدة كل يوم.",
          "تحدث باللغة الإنجليزية باستمرار.",
          "راجع ما تعلمته بشكل منتظم."
        ]
      }
    ]
  }
];

const categories = [
  { label: "الكل", value: "All" },
  { label: "القواعد", value: "Grammar" },
  { label: "المفردات", value: "Vocabulary" },
  { label: "القراءة", value: "Reading" },
  { label: "نصائح", value: "Tips" }
];

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M12 7v14m0-14C9 4 5 4 2 5v14c3-1 7-1 10 2m0-14c3-3 7-3 10-2v14c-3-1-7-1-10 2" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedLesson, setSelectedLesson] = useState<
    (typeof lessons)[number] | null
  >(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const filteredLessons = lessons.filter((lesson) => {
    const categoryMatch =
      activeCategory === "All" || lesson.category === activeCategory;

    const searchMatch =
      lesson.title.toLowerCase().includes(search.toLowerCase()) ||
      lesson.description.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredLessons.length / pageSize));
  const paginatedLessons = filteredLessons.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f6] pt-[78px] text-[#202b40]">

      {/* NAVBAR */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/50 bg-[#faf9f6]/75 shadow-[0_4px_30px_rgba(35,61,101,0.06)] backdrop-blur-2xl transition-all duration-500">
        <div className="mx-auto flex h-[78px] max-w-[1380px] items-center justify-between px-5 md:px-10">

          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#233d65] text-white">
              <BookIcon />
            </div>
            <div>
              <h1 className="text-lg font-black text-[#233d65]">
                Wafaa <span className="text-[#c49b61]">English</span>
              </h1>
              <p className="text-[9px] tracking-[2px] text-gray-400">
                LEARN · GROW · ACHIEVE
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm text-gray-500 transition-colors duration-300 hover:text-[#c49b61]">الرئيسية</a>
            <a href="#lessons" className="text-sm text-gray-500 transition-colors duration-300 hover:text-[#c49b61]">الدروس</a>
            <a href="#categories" className="text-sm text-gray-500 transition-colors duration-300 hover:text-[#c49b61]">التصنيفات</a>
            <a href="#private-lessons" className="text-sm text-gray-500 transition-colors duration-300 hover:text-[#c49b61]">الدروس الخصوصية</a>
            <a href="#about" className="text-sm text-gray-500 transition-colors duration-300 hover:text-[#c49b61]">عن الموقع</a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#233d65] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#c49b61] md:flex"
          >
            <span>احجز عبر واتساب</span>
            <Arrow />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-gray-200 p-2.5 md:hidden"
            aria-label="القائمة"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-gray-100 bg-[#faf9f6] px-7 py-6 md:hidden">
            {[
              ["الرئيسية", "#"],
              ["الدروس", "#lessons"],
              ["التصنيفات", "#categories"],
              ["الدروس الخصوصية", "#private-lessons"],
              ["عن الموقع", "#about"]
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} className="text-sm font-semibold">
                {label}
              </a>
            ))}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="font-bold text-green-700">
              احجز عبر واتساب
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <div className="absolute -right-40 -top-32 h-[450px] w-[450px] rounded-full bg-[#e9dfcd]/60 blur-[110px]" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-2">

          <div className="animate-[fadeUp_.8s_ease-out]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e5d8c1] bg-white px-4 py-2 text-xs font-bold text-[#a27a42]">
              <span className="h-2 w-2 rounded-full bg-[#c49b61]" />
              YOUR JOURNEY TO BETTER ENGLISH
            </div>

            <h2 className="text-5xl font-black leading-[1.3] text-[#233d65] md:text-7xl">
              تعلم الإنجليزية
              <br />
              وافتح آفاقاً
              <br />
              <span className="text-[#c49b61]">جديدة لمستقبلك.</span>
            </h2>

            <p className="mt-8 max-w-[520px] text-base leading-9 text-gray-500">
              اكتشف شروحات اللغة الإنجليزية بطريقة سهلة ومنظمة،
              وطور مهاراتك في القواعد والمفردات والقراءة خطوة بخطوة.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#lessons" className="flex items-center gap-3 rounded-full bg-[#233d65] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#c49b61]">
                استكشف الدروس <Arrow />
              </a>
              <a href="#private-lessons" className="rounded-full border border-gray-300 px-8 py-4 text-sm font-bold text-[#233d65] transition hover:border-[#c49b61]">
                الدروس الخصوصية
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f0e7d8] text-xl text-[#c49b61]">
                ✦
              </div>
              <div>
                <p className="text-sm font-bold text-[#233d65]">التعلم يبدأ بخطوة</p>
                <p className="text-xs text-gray-400">Every day is a new opportunity.</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px] animate-[fadeUp_1s_ease-out]">
            <div className="overflow-hidden rounded-[35px] border-[9px] border-white shadow-2xl shadow-[#233d65]/15">
              <div className="relative h-[420px] md:h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200"
                  alt="English Learning"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152d4d]/90 via-transparent to-transparent" />
                <div className="absolute left-6 top-6 rounded-2xl bg-white/95 p-4 shadow-lg">
                  <p className="text-[10px] font-bold tracking-widest text-gray-400">WORD OF THE DAY</p>
                  <p className="mt-1 text-2xl font-black text-[#233d65]">Believe.</p>
                  <p className="text-xs text-[#c49b61]">آمن بنفسك</p>
                </div>
                <div className="absolute bottom-8 left-7 text-white">
                  <p className="text-xs font-bold tracking-[3px] text-[#e4c28f]">LEARN SOMETHING NEW</p>
                  <h3 className="mt-3 text-4xl font-black md:text-5xl">
                    English is
                    <br />your new world.
                  </h3>
                  <p className="mt-4 text-sm text-white/70">Learn at your own pace.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-y border-[#eae5dc] bg-white px-5 py-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            ["01", "شروحات مبسطة", "Easy Explanations"],
            ["02", "أمثلة واضحة", "Clear Examples"],
            ["03", "تعلم منظم", "Organized Learning"],
            ["04", "طور مهاراتك", "Improve Your Skills"]
          ].map(([number, title, subtitle]) => (
            <div key={number}>
              <p className="text-sm font-bold tracking-widest text-[#c49b61]">{number}</p>
              <h3 className="mt-2 font-extrabold text-[#233d65]">{title}</h3>
              <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="scroll-mt-24 px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold tracking-[4px] text-[#c49b61]">EXPLORE & DISCOVER</p>
            <h2 className="mt-4 text-3xl font-black text-[#233d65] md:text-5xl">
              اختر المجال الذي تريد تعلمه
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              ابدأ من المجال المناسب لمستواك وطور معرفتك.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["Aa", "القواعد", "Grammar", "Grammar Lessons"],
              ["✎", "المفردات", "Vocabulary", "New Vocabulary"],
              ["▤", "القراءة", "Reading", "Reading Skills"],
              ["✧", "نصائح", "Tips", "Learning Tips"]
            ].map(([icon, label, value, subtitle]) => (
              <button
                key={value}
                onClick={() => {
                  setActiveCategory(value);
                  setCurrentPage(1);
                  document.getElementById("lessons")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group rounded-[24px] border border-[#ebe6dd] bg-white p-7 text-right transition duration-300 hover:-translate-y-2 hover:border-[#c49b61] hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5efe5] text-xl font-bold text-[#c49b61] transition group-hover:bg-[#233d65] group-hover:text-white">
                  {icon}
                </div>
                <h3 className="mt-6 font-extrabold text-[#233d65]">{label}</h3>
                <p className="mt-2 text-xs text-gray-400">{subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LESSONS */}
      <section id="lessons" className="scroll-mt-24 bg-[#f1efe9] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1150px]">

          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[4px] text-[#c49b61]">LEARNING LIBRARY</p>
              <h2 className="mt-4 text-3xl font-black text-[#233d65] md:text-5xl">
                الدروس والمقالات
              </h2>
              <p className="mt-4 text-sm text-gray-500">
                اختر درساً وابدأ التعلم من خلال الشروحات والأمثلة.
              </p>
            </div>

            <div className="relative w-full md:max-w-[320px]">
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="ابحث عن درس..."
                className="w-full rounded-full border border-[#e3dfd6] bg-white py-4 pl-5 pr-12 text-sm outline-none transition focus:border-[#c49b61]"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">⌕</span>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => {
                  setActiveCategory(category.value);
                  setCurrentPage(1);
                }}
                className={`rounded-full px-6 py-3 text-xs font-bold transition ${
                  activeCategory === category.value
                    ? "bg-[#233d65] text-white shadow-lg"
                    : "border border-[#e3dfd6] bg-white text-gray-500 hover:border-[#c49b61]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5">
            {paginatedLessons.map((lesson) => (
              <article
                key={lesson.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#e9e5dd] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl md:flex-row md:rounded-[25px]"
              >
                <div className="relative h-[105px] shrink-0 overflow-hidden sm:h-[145px] md:h-auto md:w-[32%]">
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-[#233d65]">
                    {lesson.categoryAr}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-5 md:p-8">
                  <div className="flex flex-wrap items-center gap-1.5 text-[9px] text-gray-400 sm:gap-3 sm:text-[11px]">
                    <span>{lesson.level}</span>
                    <span className="h-1 w-1 rounded-full bg-[#c49b61]" />
                    <span>{lesson.duration}</span>
                  </div>

                  <h3 className="mt-2 break-words text-sm font-extrabold leading-6 text-[#233d65] transition group-hover:text-[#c49b61] sm:mt-4 sm:text-lg sm:leading-relaxed md:text-2xl">
                    {lesson.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[10px] leading-5 text-gray-500 sm:mt-3 sm:text-xs sm:leading-7 md:text-sm md:leading-8">
                    {lesson.description}
                  </p>

                  <div className="mt-3 flex flex-col items-start justify-between gap-2 border-t border-gray-100 pt-3 sm:mt-6 sm:flex-row sm:items-center sm:pt-5">
                    <span className="text-xs font-semibold text-gray-400">
                      Wafaa English
                    </span>

                    <button
                      onClick={() => {
                        setSelectedLesson(lesson);
                        document.body.style.overflow = "hidden";
                      }}
                      className="flex items-center gap-1 rounded-full bg-[#233d65] px-3 py-2 text-[9px] font-bold text-white transition hover:bg-[#c49b61] sm:gap-2 sm:px-5 sm:py-3 sm:text-xs"
                    >
                      قراءة الدرس <Arrow />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredLessons.length > 0 && (
            <div className="mt-10 flex items-center justify-center gap-2" dir="ltr">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                aria-label="الصفحة السابقة"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dcd5c9] bg-white text-lg font-bold text-[#233d65] transition hover:bg-[#233d65] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >‹</button>
              <span className="min-w-[76px] text-center text-xs font-bold text-[#233d65]" dir="rtl">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage === totalPages}
                aria-label="الصفحة التالية"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dcd5c9] bg-white text-lg font-bold text-[#233d65] transition hover:bg-[#233d65] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >›</button>
              <button
                type="button"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                aria-label="الانتقال إلى آخر صفحة"
                title="آخر صفحة"
                className="flex h-10 items-center justify-center rounded-full border border-[#dcd5c9] bg-white px-3 text-sm font-bold text-[#233d65] transition hover:bg-[#233d65] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >آخر صفحة »</button>
            </div>
          )}

          {filteredLessons.length === 0 && (
            <div className="rounded-3xl bg-white py-16 text-center">
              <h3 className="text-xl font-bold text-[#233d65]">لا توجد دروس مطابقة</h3>
              <p className="mt-3 text-sm text-gray-400">جرب البحث بكلمات أخرى.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                  setCurrentPage(1);
                }}
                className="mt-5 rounded-full bg-[#233d65] px-6 py-3 text-sm font-bold text-white"
              >
                عرض جميع الدروس
              </button>
            </div>
          )}

        </div>
      </section>

      {/* PRIVATE LESSONS */}
      <section id="private-lessons" className="scroll-mt-24 px-5 py-24 md:px-10">
        <div className="relative mx-auto max-w-[1150px] overflow-hidden rounded-[35px] bg-[#233d65] px-7 py-14 md:px-16 md:py-20">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-[#e4c28f]/40 bg-white/5 px-4 py-2 text-xs font-bold text-[#e4c28f]">
                PRIVATE & SUPPORT LESSONS
              </span>

              <h2 className="mt-7 text-3xl font-black leading-relaxed text-white md:text-5xl">
                ارتقِ بمستواك في اللغة الإنجليزية
              </h2>

              <p className="mt-6 text-sm leading-9 text-white/65">
                هل تحتاج إلى متابعة فردية أو تقوية في اللغة الإنجليزية؟
                احصل على دروس خصوصية تساعدك على فهم القواعد وتطوير
                مهاراتك وتحقيق أهدافك التعليمية.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#e4c28f] px-8 py-4 text-sm font-extrabold text-[#233d65] transition hover:-translate-y-1 hover:bg-white"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.59 5.96L.05 24l6.26-1.64a11.93 11.93 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.89 7.01c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.25-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.3 1.27.48 1.7.62.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/>
                </svg>
                احجز درسك عبر واتساب
                <Arrow />
              </a>

              <p className="mt-5 text-xs text-white/50">
                خدمة مدفوعة – تفاصيل الأسعار والمواعيد عبر واتساب.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm md:p-9">
              <h3 className="text-xl font-bold text-white">الخدمات التعليمية</h3>

              <div className="mt-8 flex flex-col gap-7">
                {[
                  ["01", "دروس خصوصية", "متابعة تعليمية فردية."],
                  ["02", "تقوية ومراجعة", "مراجعة القواعد والمواضيع المهمة."],
                  ["03", "تطوير المهارات", "تحسين القراءة والكتابة والمفردات."],
                  ["04", "متابعة تعليمية", "مساعدة في فهم الدروس والتطبيق."]
                ].map(([number, title, description]) => (
                  <div key={number} className="flex items-start gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e4c28f]/15 text-sm font-bold text-[#e4c28f]">
                      {number}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{title}</h4>
                      <p className="mt-2 text-xs leading-6 text-white/50">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 px-5 pb-28 md:px-10">
        <div className="mx-auto grid max-w-[1150px] items-center gap-14 md:grid-cols-2">
          <div className="overflow-hidden rounded-[30px] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=1000"
              alt="English education"
              className="h-[350px] w-full object-cover md:h-[440px]"
            />
          </div>

          <div>
            <p className="text-xs font-bold tracking-[4px] text-[#c49b61]">ABOUT THE WEBSITE</p>
            <h2 className="mt-5 text-4xl font-black leading-tight text-[#233d65] md:text-5xl">
              تعلم اليوم، واصنع مستقبلك.
            </h2>
            <p className="mt-7 text-base leading-9 text-gray-500">
              Wafaa for English Language منصة تعليمية تهدف إلى تقديم
              محتوى يساعدك على فهم اللغة الإنجليزية وتطوير مهاراتك
              من خلال شروحات مبسطة وأمثلة واضحة ومواضيع متنوعة.
            </p>
            <p className="mt-4 text-base leading-9 text-gray-500">
              ابدأ رحلتك التعليمية، واجعل تعلم الإنجليزية جزءاً من يومك.
            </p>
            <a href="#lessons" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#233d65] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#c49b61]">
              اكتشف الدروس <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e9e5dd] bg-white px-5 py-12 md:px-10">
        <div className="mx-auto flex max-w-[1250px] flex-col items-center justify-between gap-7 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#233d65] text-white">
              <BookIcon />
            </div>
            <div>
              <h3 className="font-extrabold text-[#233d65]">Wafaa English</h3>
              <p className="text-[10px] tracking-widest text-gray-400">LEARN · GROW · ACHIEVE</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-gray-400">
            <a href="#" className="hover:text-[#c49b61]">الرئيسية</a>
            <a href="#lessons" className="hover:text-[#c49b61]">الدروس</a>
            <a href="#private-lessons" className="hover:text-[#c49b61]">الدروس الخصوصية</a>
            <a href="#about" className="hover:text-[#c49b61]">عن الموقع</a>
          </div>

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-green-700">
            تواصل عبر واتساب
          </a>
        </div>

        <div className="mx-auto mt-9 max-w-[1250px] border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
          © 2026 Wafaa for English Language. All Rights Reserved.
        </div>
      </footer>

      {/* LESSON READER MODAL */}
      {selectedLesson && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14243a]/75 p-3 backdrop-blur-sm md:p-8"
          onClick={() => {
            setSelectedLesson(null);
            document.body.style.overflow = "";
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedLesson.title}
            className="relative max-h-[90vh] w-full max-w-[850px] overflow-y-auto rounded-[25px] bg-[#faf9f6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setSelectedLesson(null);
                document.body.style.overflow = "";
              }}
              aria-label="إغلاق الدرس"
              className="sticky right-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-[#233d65] shadow-md"
            >
              ×
            </button>

            <div className="px-6 pb-10 md:px-12">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={selectedLesson.image}
                  alt={selectedLesson.title}
                  className="h-[220px] w-full object-cover md:h-[300px]"
                />
              </div>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-bold text-[#a27a42]">
                <span className="rounded-full bg-[#f0e7d8] px-4 py-2">{selectedLesson.categoryAr}</span>
                <span className="rounded-full bg-[#f0e7d8] px-4 py-2">{selectedLesson.level}</span>
                <span className="rounded-full bg-[#f0e7d8] px-4 py-2">{selectedLesson.duration}</span>
              </div>

              <h2 className="mt-6 text-2xl font-black leading-relaxed text-[#233d65] md:text-4xl">
                {selectedLesson.title}
              </h2>

              <p className="mt-5 text-base leading-9 text-gray-600">
                {selectedLesson.intro}
              </p>

              <div className="mt-9 flex flex-col gap-8">
                {selectedLesson.sections.map((section, index) => (
                  <section key={index} className="rounded-2xl border border-[#e9e5dd] bg-white p-6 md:p-8">
                    <h3 className="border-r-4 border-[#c49b61] pr-4 text-xl font-extrabold text-[#233d65]">
                      {section.heading}
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-gray-600">
                      {section.text}
                    </p>

                    <div className="mt-5 flex flex-col gap-3">
                      {section.examples.map((example, i) => (
                        <div key={i} className="rounded-xl bg-[#f5f3ee] p-4 text-sm font-medium leading-7 text-[#233d65]">
                          <span className="ml-2 text-[#c49b61]">✓</span>
                          {example}
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-[#233d65] p-7 text-center text-white">
                <h3 className="text-xl font-bold">هل تحتاج إلى مزيد من المساعدة؟</h3>
                <p className="mt-3 text-sm text-white/65">
                  احجز درساً خصوصياً للحصول على متابعة وتقوية في اللغة الإنجليزية.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-full bg-[#e4c28f] px-7 py-3 text-sm font-bold text-[#233d65] transition hover:bg-white"
                >
                  تواصل عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL FLOATING BUTTONS */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
        <a
          href="https://www.instagram.com/english_wafaa/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تابعنا على إنستغرام"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white shadow-xl transition hover:scale-110"
        >
          <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition hover:scale-110"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.59 5.96L.05 24l6.26-1.64a11.93 11.93 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.89 7.01c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.25-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.3 1.27.48 1.7.62.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/>
        </svg>
        </a>
      </div>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          margin: 0;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        ::selection {
          background: #c49b61;
          color: white;
        }
      `}</style>
    </main>
  );
}