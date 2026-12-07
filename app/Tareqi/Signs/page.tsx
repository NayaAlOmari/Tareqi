"use client";

import React, { useState } from "react";
import Link from "next/link";

type SignCategory = "all" | "regulatory" | "warning" | "prohibitory" | "mandatory" | "guide";

interface TrafficSign {
  id: string;
  name: string;
  category: Exclude<SignCategory, "all">;
  categoryLabel: string;
  shapeLabel: string;
  meaning: string;
  action: string;
  svg: React.ReactNode;
}

const SIGNS: TrafficSign[] = [
  {
    id: "stop",
    name: "إشارة قف الإلزامية (STOP)",
    category: "regulatory",
    categoryLabel: "إشارات الأولوية",
    shapeLabel: "مثمن أحمر",
    meaning: "تُلزم السائق بالتوقف التام عند خط الوقوف وإعطاء الأولوية الكاملة للمركبات في الطريق المتقاطع.",
    action: "أوقف العجلات تماماً، انظر يساراً ثم يميناً ثم يساراً، ولا تتحرك إلا بعد خلو الطريق.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="25,6 55,6 74,25 74,55 55,74 25,74 6,55 6,25"
          fill="#B91C1C"
          stroke="#FAF6F0"
          strokeWidth="3"
        />
        <text x="40" y="46" textAnchor="middle" fill="#FAF6F0" fontSize="18" fontWeight="bold">
          قف
        </text>
      </svg>
    ),
  },
  {
    id: "yield",
    name: "إفساح الطريق / أعطِ الأفضلية",
    category: "regulatory",
    categoryLabel: "إشارات الأولوية",
    shapeLabel: "مثلث مقلوب",
    meaning: "تُشير إلى ضرورة تخفيف السرعة والاستعداد للتوقف لإعطاء الأفضلية للمركبات في الطريق الرئيسي أو الدوار.",
    action: "خفف السرعة تدريجياً، راقب حركة السير القادمة، وتوقف فقط إذا لزم الأمر.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="8,14 72,14 40,70"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "priority-road",
    name: "طريق ذو أولوية",
    category: "regulatory",
    categoryLabel: "إشارات الأولوية",
    shapeLabel: "معين بإطار داكن",
    meaning: "تدل على أنك تسير في طريق رئيسي يتمتع بالأولوية على الطرق الفرعية المتقاطعة معه.",
    action: "تابع سيرك بثبات مع البقاء يقظاً لأي مركبة قد تندمج من الطرق الجانبية.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,8 72,40 40,72 8,40"
          fill="#F59E0B"
          stroke="#2C1E14"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <polygon
          points="40,17 63,40 40,63 17,40"
          fill="none"
          stroke="#FAF6F0"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "no-entry",
    name: "ممنوع الدخول",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة حمراء",
    meaning: "تمنع دخول جميع المركبات من هذا الاتجاه لأن الطريق باتجاه واحد معاكس أو مخصص لجهة محددة.",
    action: "لا تدخل هذا الشارع إطلاقاً وابحث عن مسار بديل مسموح.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#B91C1C" />
        <rect x="18" y="34" width="44" height="12" rx="3" fill="#FAF6F0" />
      </svg>
    ),
  },
  {
    id: "speed-limit-50",
    name: "الحد الأقصى للسرعة 50 كم/س",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة بإطار أحمر",
    meaning: "تحدد السرعة القصوى المسموح بها في هذا المقطع من الطريق بـ 50 كيلومتراً في الساعة.",
    action: "راقب عداد السرعة والتزم بالحد المسموح، وخفف أكثر في حال المطر أو الازدحام.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#FAF6F0" stroke="#B91C1C" strokeWidth="7" />
        <text x="40" y="48" textAnchor="middle" fill="#2C1E14" fontSize="22" fontWeight="bold">
          50
        </text>
      </svg>
    ),
  },
  {
    id: "no-parking",
    name: "ممنوع الوقوف والتوقف",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة زرقاء بإشارة X",
    meaning: "يُمنع وقوف المركبات أو حتى التوقف المؤقت لإنزال الركاب على جانب هذا الطريق.",
    action: "تابع السير ولا تتوقف بجانب الرصيف حتى لا تعيق حركة المرور أو تتعرض لمخالفة.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#1D4ED8" stroke="#B91C1C" strokeWidth="7" />
        <line x1="22" y1="22" x2="58" y2="58" stroke="#B91C1C" strokeWidth="7" />
        <line x1="58" y1="22" x2="22" y2="58" stroke="#B91C1C" strokeWidth="7" />
      </svg>
    ),
  },
  {
    id: "no-overtaking",
    name: "ممنوع التجاوز",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة بإطار أحمر",
    meaning: "يُمنع تجاوز المركبات الأخرى في هذا المقطع بسبب ضعف الرؤية أو ضيق الطريق.",
    action: "ابقَ في مسارك خلف المركبة التي أمامك وحافظ على مسافة أمان كافية.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#FAF6F0" stroke="#B91C1C" strokeWidth="7" />
        <rect x="23" y="34" width="11" height="18" rx="2" fill="#B91C1C" />
        <rect x="44" y="28" width="11" height="24" rx="2" fill="#2C1E14" />
        <line x1="20" y1="58" x2="60" y2="22" stroke="#B91C1C" strokeWidth="5" />
      </svg>
    ),
  },
  {
    id: "no-left-turn",
    name: "ممنوع الانعطاف يساراً",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة بإطار أحمر",
    meaning: "يُمنع الانعطاف نحو اليسار عند التقاطع أو الفتحة القادمة.",
    action: "استمر في السير للأمام أو انعطف يميناً إذا كان مسموحاً، ولا تنعطف يساراً.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#FAF6F0" stroke="#B91C1C" strokeWidth="7" />
        <path
          d="M48 56 L48 42 Q48 34 38 34 L27 34"
          fill="none"
          stroke="#2C1E14"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="30,28 21,34 30,40" fill="#2C1E14" />
        <line x1="20" y1="58" x2="60" y2="22" stroke="#B91C1C" strokeWidth="5" />
      </svg>
    ),
  },
  {
    id: "no-u-turn",
    name: "ممنوع الدوران للخلف (U-Turn)",
    category: "prohibitory",
    categoryLabel: "إشارات المنع",
    shapeLabel: "دائرة بإطار أحمر",
    meaning: "يُمنع الاستدارة الكاملة للعودة بالاتجاه المعاكس في هذا الموقع.",
    action: "واصل السير حتى تصل إلى دوار أو تقاطع يسمح بالاستدارة الآمنة.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#FAF6F0" stroke="#B91C1C" strokeWidth="7" />
        <path
          d="M28 54 L28 36 A12 12 0 0 1 52 36 L52 44"
          fill="none"
          stroke="#2C1E14"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="46,41 52,50 58,41" fill="#2C1E14" />
        <line x1="20" y1="58" x2="60" y2="22" stroke="#B91C1C" strokeWidth="5" />
      </svg>
    ),
  },
  {
    id: "pedestrian-warning",
    name: "انتبه: ممر مشاة أمامك",
    category: "warning",
    categoryLabel: "إشارات التحذير",
    shapeLabel: "مثلث تحذيري",
    meaning: "تحذّر السائق من الاقتراب من منطقة عبور للمشاة أو قرب مدرسة أو سوق.",
    action: "خفف السرعة مسبقاً واستعد للتوقف الفوري لإعطاء المشاة حق العبور.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,10 72,66 8,66"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="34" r="3.5" fill="#2C1E14" />
        <path d="M40 39 L40 50 M34 44 L46 43 M40 50 L34 59 M40 50 L46 59" stroke="#2C1E14" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "sharp-curve",
    name: "انتبه: منعطف خطير",
    category: "warning",
    categoryLabel: "إشارات التحذير",
    shapeLabel: "مثلث تحذيري",
    meaning: "تنبيه بوجود انحناء حاد في الطريق يتطلب تقليل السرعة والتحكم بالمقود.",
    action: "خفف السرعة قبل الدخول في المنعطف، والتزم بمسارك دون تجاوز.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,10 72,66 8,66"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M34 58 L34 45 Q34 36 45 36 L48 36"
          fill="none"
          stroke="#2C1E14"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="46,30 55,36 46,42" fill="#2C1E14" />
      </svg>
    ),
  },
  {
    id: "slippery-road",
    name: "انتبه: طريق زلق",
    category: "warning",
    categoryLabel: "إشارات التحذير",
    shapeLabel: "مثلث تحذيري",
    meaning: "تحذير من انخفاض تماسك الإطارات مع سطح الطريق بسبب البلل أو الزيوت أو الرمال.",
    action: "تجنب الكبح المفاجئ أو التسارع الحاد، وزِد مسافة الأمان عن المركبة الأمامية.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,10 72,66 8,66"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M25 49 Q32 42 40 49 T55 49"
          fill="none"
          stroke="#2C1E14"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M27 56 Q34 50 41 56 T54 56"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "road-work",
    name: "انتبه: أشغال وصيانة على الطريق",
    category: "warning",
    categoryLabel: "إشارات التحذير",
    shapeLabel: "مثلث تحذيري",
    meaning: "تنبيه بوجود أعمال حفر أو صيانة أو عمال ومعدات بالقرب من مسار السير.",
    action: "خفف السرعة والتزم بتعليمات المرور والتحويلات المؤقتة وابتعد عن منطقة العمل.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,10 72,66 8,66"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M40 31 L31 58 H49 Z" fill="#B91C1C" />
        <line x1="34" y1="47" x2="46" y2="47" stroke="#FAF6F0" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: "crossroad-warning",
    name: "انتبه: تقاطع طرق أمامك",
    category: "warning",
    categoryLabel: "إشارات التحذير",
    shapeLabel: "مثلث تحذيري",
    meaning: "تحذير من الاقتراب من تقاطع تتقاطع فيه طرق أو مسارات حركة متعددة.",
    action: "خفف السرعة وراقب المركبات القادمة من اليمين واليسار قبل عبور التقاطع.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <polygon
          points="40,10 72,66 8,66"
          fill="#FAF6F0"
          stroke="#B91C1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <line x1="40" y1="30" x2="40" y2="58" stroke="#2C1E14" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="27" y1="44" x2="53" y2="44" stroke="#2C1E14" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "roundabout-mandatory",
    name: "اتجاه إجباري للدوار",
    category: "mandatory",
    categoryLabel: "إشارات الإلزام",
    shapeLabel: "دائرة زرقاء",
    meaning: "تُلزم السائق بالالتفاف حول الدوار بالاتجاه المحدد وعدم السير عكس السير.",
    action: "أعطِ الأولوية للمركبات الموجودة داخل الدوار مسبقاً ثم اندمج بسلاسة.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#1D4ED8" />
        <circle
          cx="40"
          cy="40"
          r="15"
          fill="none"
          stroke="#FAF6F0"
          strokeWidth="4"
          strokeDasharray="22 8"
        />
        <polygon points="40,20 47,26 39,29" fill="#FAF6F0" />
      </svg>
    ),
  },
  {
    id: "turn-right-mandatory",
    name: "اتجاه إجباري نحو اليمين",
    category: "mandatory",
    categoryLabel: "إشارات الإلزام",
    shapeLabel: "دائرة زرقاء",
    meaning: "تُلزم السائق بالانعطاف إلى اليمين عند الوصول إلى نهاية الطريق أو التقاطع.",
    action: "شغّل الغماز الأيمن مبكراً وانتقل إلى المسار الأيمن قبل الوصول للتقاطع.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="32" fill="#1D4ED8" />
        <line x1="22" y1="40" x2="50" y2="40" stroke="#FAF6F0" strokeWidth="5.5" strokeLinecap="round" />
        <polygon points="47,30 60,40 47,50" fill="#FAF6F0" />
      </svg>
    ),
  },
  {
    id: "parking-guide",
    name: "موقف سيارات مسموح (P)",
    category: "guide",
    categoryLabel: "إشارات إرشادية",
    shapeLabel: "مربع أزرق",
    meaning: "تُرشد السائق إلى وجود مكان مخصص ومسموح لوقوف المركبات.",
    action: "استخدم إشارة الغماز قبل التباطؤ واصطف داخل الخطوط المخصصة.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <rect x="10" y="10" width="60" height="60" rx="10" fill="#1D4ED8" />
        <text x="40" y="53" textAnchor="middle" fill="#FAF6F0" fontSize="34" fontWeight="bold">
          P
        </text>
      </svg>
    ),
  },
  {
    id: "pedestrian-path",
    name: "ممر مخصص للمشاة",
    category: "guide",
    categoryLabel: "إشارات إرشادية",
    shapeLabel: "مربع أزرق",
    meaning: "تُشير إلى مسار مخصص لعبور أو سير المشاة بأمان بعيداً عن حركة المركبات.",
    action: "لا تقف أو تسِر بمركبتك فوق الممر المخصص للمشاة واحترم حقهم في العبور الآمن.",
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <rect x="10" y="10" width="60" height="60" rx="10" fill="#1D4ED8" />
        <circle cx="40" cy="28" r="4" fill="#FAF6F0" />
        <path
          d="M40 34 L40 48 M33 40 L47 39 M40 48 L33 59 M40 48 L47 59"
          stroke="#FAF6F0"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const QUIZ_QUESTIONS = [
  {
    question: "ماذا يعني الشكل المثمّن ذو اللون الأحمر (إشارة قف)؟",
    options: [
      "تخفيف السرعة فقط إذا كانت هناك سيارات",
      "التوقف التام قبل خط الوقوف وإعطاء الأولوية",
      "ممنوع الدخول نهائياً",
    ],
    correctIndex: 1,
  },
  {
    question: "ما الشكل الهندسي المميز لإشارات التحذير والانتباه؟",
    options: [
      "مثلث ذو رأس للأعلى وإطار أحمر",
      "دائرة زرقاء بالكامل",
      "مربع أخضر",
    ],
    correctIndex: 0,
  },
  {
    question: "عند رؤية إشارة (إفساح الطريق / المثلث المقلوب) قبل الدوار، لمن تكون الأولوية؟",
    options: [
      "للمركبة الداخلة إلى الدوار بسرعة",
      "للمركبات الموجودة داخل الدوار مسبقاً",
      "للمركبة الأكبر حجماً",
    ],
    correctIndex: 1,
  },
  {
    question: "ما التصرف الصحيح عند رؤية إشارة (ممنوع التجاوز)؟",
    options: [
      "التجاوز السريع قبل المنعطف",
      "البقاء في المسار والالتزام بعدم التجاوز حتى انتهاء المنع",
      "الانتقال إلى المسار المعاكس مؤقتاً",
    ],
    correctIndex: 1,
  },
];

const CATEGORIES: { id: SignCategory; label: string }[] = [
  { id: "all", label: "جميع الإشارات" },
  { id: "regulatory", label: "الأولوية" },
  { id: "warning", label: "التحذيرية" },
  { id: "prohibitory", label: "المنع" },
  { id: "mandatory", label: "الإلزامية" },
  { id: "guide", label: "الإرشادية" },
];

export default function TrafficSignsLearningPage() {
  const [activeTab, setActiveTab] = useState<"learn" | "quiz">("learn");
  const [selectedCategory, setSelectedCategory] = useState<SignCategory>("all");
  const [search, setSearch] = useState("");
  const [selectedSign, setSelectedSign] = useState<TrafficSign | null>(null);

  // حالات الاختبار السريع
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const filteredSigns = SIGNS.filter((sign) => {
    const matchCategory = selectedCategory === "all" || sign.category === selectedCategory;
    const q = search.trim();
    const matchSearch =
      !q || sign.name.includes(q) || sign.meaning.includes(q) || sign.categoryLabel.includes(q);
    return matchCategory && matchSearch;
  });

  const quizScore = QUIZ_QUESTIONS.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <main dir="rtl" className="max-w-6xl mx-auto px-6 py-10 md:py-14 space-y-10">
      {/* رأس الصفحة */}
      <section className="bg-[#F3E8D8] border border-[#DFCCB4] rounded-3xl p-8 md:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8] text-xs font-extrabold px-3 py-1 rounded-full">
              الأكاديمية النظرية • طريقي ({SIGNS.length} إشارة مرورية)
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2C1E14]">
              تعلّم إشارات المرور وقواعد الطريق
            </h1>
            <p className="text-sm text-[#4A3525] leading-relaxed">
              تعرّف على أشكال إشارات المرور ومعانيها وكيفية التصرف الصحيح عند كل إشارة، ثم اختبر
              معلوماتك قبل الامتحان النظري والعملي.
            </p>
          </div>

          {/* التبديل بين الشرح والاختبار */}
          <div className="flex gap-2 bg-[#FAF6F0] p-1.5 rounded-2xl border border-[#DFCCB4] shrink-0 self-start">
            <button
              type="button"
              onClick={() => setActiveTab("learn")}
              className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
                activeTab === "learn"
                  ? "bg-[#6D1A2B] text-[#FAF6F0]"
                  : "text-[#4A3525] hover:text-[#6D1A2B]"
              }`}
            >
              دليل الإشارات
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
                activeTab === "quiz"
                  ? "bg-[#6D1A2B] text-[#FAF6F0]"
                  : "text-[#4A3525] hover:text-[#6D1A2B]"
              }`}
            >
              اختبر معلوماتك
            </button>
          </div>
        </div>

        {/* مفتاح الأشكال الهندسية للإشارات */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#DFCCB4] text-xs">
          <div className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-3.5">
            <strong className="text-[#6D1A2B] block mb-0.5">المثلث الأحمر</strong>
            <span className="text-[#4A3525]">تحذير وانتباه لخطر أو تغيير في الطريق</span>
          </div>
          <div className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-3.5">
            <strong className="text-[#6D1A2B] block mb-0.5">الدائرة الحمراء</strong>
            <span className="text-[#4A3525]">منع أو تقييد سرعة أو اتجاه</span>
          </div>
          <div className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-3.5">
            <strong className="text-[#6D1A2B] block mb-0.5">الدائرة الزرقاء</strong>
            <span className="text-[#4A3525]">إلزام باتجاه أو مسار محدد</span>
          </div>
          <div className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-3.5">
            <strong className="text-[#6D1A2B] block mb-0.5">المربع / المستطيل</strong>
            <span className="text-[#4A3525]">إرشاد ومعلومات لخدمات الطريق</span>
          </div>
        </div>
      </section>

      {activeTab === "learn" ? (
        <>
          {/* شريط الفلترة والبحث */}
          <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer border ${
                    selectedCategory === cat.id
                      ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B]"
                      : "bg-[#FAF6F0] text-[#4A3525] border-[#D7C0A3] hover:bg-[#F3E8D8]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث باسم الإشارة أو معناها..."
              className="w-full lg:w-72 bg-[#FAF6F0] border border-[#D7C0A3] focus:border-[#6D1A2B] focus:outline-none px-4 py-2.5 rounded-xl text-sm font-semibold text-[#2C1E14]"
            />
          </section>

          {/* شبكة بطاقات الإشارات */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSigns.map((sign) => (
              <article
                key={sign.id}
                className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-xs hover:border-[#6D1A2B]/50 transition"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-20 h-20 rounded-2xl bg-[#F3E8D8] border border-[#DFCCB4] flex items-center justify-center shrink-0">
                      {sign.svg}
                    </div>
                    <div className="text-left space-y-1">
                      <span className="inline-block text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8]">
                        {sign.categoryLabel}
                      </span>
                      <p className="text-[11px] font-bold text-[#5D4037]">{sign.shapeLabel}</p>
                    </div>
                  </div>

                  <h2 className="text-lg font-extrabold text-[#2C1E14]">{sign.name}</h2>
                  <p className="text-sm text-[#4A3525] leading-relaxed">{sign.meaning}</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="bg-[#F3E8D8]/80 border border-[#E6D7C3] rounded-2xl p-3.5 text-xs text-[#2C1E14]">
                    <strong className="text-[#6D1A2B]">التصرف الصحيح: </strong>
                    {sign.action}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSign(sign)}
                    className="w-full py-2 rounded-xl text-xs font-extrabold text-[#6D1A2B] bg-[#F5E6E8]/60 hover:bg-[#F5E6E8] transition cursor-pointer"
                  >
                    عرض البطاقة المكبّرة
                  </button>
                </div>
              </article>
            ))}
          </section>
        </>
      ) : (
        /* قسم الاختبار التفاعلي */
        <section className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-3xl p-7 md:p-10 space-y-6 max-w-3xl mx-auto">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-[#2C1E14]">اختبار سريع لإشارات المرور</h2>
            <p className="text-sm text-[#5D4037]">
              أجب عن الأسئلة التالية للتحقق من جاهزيتك لقواعد الأولوية والإشارات.
            </p>
          </div>

          <div className="space-y-6">
            {QUIZ_QUESTIONS.map((q, qIndex) => (
              <div
                key={q.question}
                className="bg-[#F3E8D8]/60 border border-[#DFCCB4] rounded-2xl p-5 space-y-3"
              >
                <p className="font-extrabold text-[#2C1E14] text-sm md:text-base">
                  {qIndex + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIndex) => {
                    const isPicked = answers[qIndex] === optIndex;
                    const isCorrect = q.correctIndex === optIndex;
                    let optionStyle =
                      "bg-[#FAF6F0] border-[#D7C0A3] text-[#2C1E14] hover:border-[#6D1A2B]";

                    if (submittedQuiz) {
                      if (isCorrect) {
                        optionStyle = "bg-emerald-800 text-white border-emerald-800";
                      } else if (isPicked && !isCorrect) {
                        optionStyle = "bg-[#6D1A2B] text-white border-[#6D1A2B]";
                      }
                    } else if (isPicked) {
                      optionStyle = "bg-[#2C1E14] text-[#FAF6F0] border-[#2C1E14]";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submittedQuiz}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))
                        }
                        className={`w-full text-right px-4 py-3 rounded-xl text-xs md:text-sm font-bold border transition cursor-pointer ${optionStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {!submittedQuiz ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < QUIZ_QUESTIONS.length}
                onClick={() => setSubmittedQuiz(true)}
                className="bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] disabled:opacity-50 text-[#FAF6F0] px-6 py-3 rounded-2xl text-sm font-extrabold transition cursor-pointer"
              >
                عرض النتيجة
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between w-full gap-4 bg-[#F3E8D8] border border-[#DFCCB4] p-4 rounded-2xl">
                <p className="text-sm font-extrabold text-[#2C1E14]">
                  نتيجتك: <span className="text-[#6D1A2B]">{quizScore}</span> من{" "}
                  {QUIZ_QUESTIONS.length}
                </p>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setSubmittedQuiz(false);
                    }}
                    className="bg-[#2C1E14] text-[#FAF6F0] px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer"
                  >
                    إعادة الاختبار
                  </button>
                  <Link
                    href="/Tareqi/prices"
                    className="bg-[#6D1A2B] text-[#FAF6F0] px-4 py-2 rounded-xl text-xs font-extrabold"
                  >
                    احجز حصتك العملية
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* نافذة معاينة مكبّرة للإشارة */}
      {selectedSign && (
        <div
          className="fixed inset-0 z-50 bg-[#2C1E14]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSign(null)}
        >
          <div
            className="bg-[#FAF6F0] border border-[#DFCCB4] rounded-3xl p-7 max-w-md w-full space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F5E6E8] text-[#6D1A2B]">
                {selectedSign.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                className="text-xs font-extrabold text-[#4A3525] hover:text-[#6D1A2B] cursor-pointer"
              >
                إغلاق ✕
              </button>
            </div>
            <div className="flex justify-center py-3 bg-[#F3E8D8] rounded-2xl">
              {selectedSign.svg}
            </div>
            <h3 className="text-xl font-extrabold text-[#2C1E14]">{selectedSign.name}</h3>
            <p className="text-sm text-[#4A3525] leading-relaxed">{selectedSign.meaning}</p>
            <div className="bg-[#F3E8D8] p-3.5 rounded-2xl text-xs text-[#2C1E14]">
              <strong className="text-[#6D1A2B]">التصرف الصحيح: </strong>
              {selectedSign.action}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}