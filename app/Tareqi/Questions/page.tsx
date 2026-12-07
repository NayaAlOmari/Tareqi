"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Question {
  id: number;
  category: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

const PASSING_SCORE = 10;
const PRACTICAL_EXAM_PATH = "/Tareqi/PracticalExam";

const categories = [
  "الكل",
  "الأولويات المرورية",
  "السرعة والأمان",
  "إشارات المرور",
];

const questionsData: Question[] = [
  {
    id: 1,
    category: "الأولويات المرورية",
    text: "عند الوصول إلى تقاطع غير منظم بإشارات ضوئية وتأتي مركبة من جهة اليمين، لمن تكون الأولوية؟",
    options: [
      "للمركبة القادمة من اليمين",
      "للمركبة الأسرع",
      "للمركبة الأكبر حجماً",
      "لمن يطلق المنبه أولاً",
    ],
    answer: 0,
    explanation:
      "في التقاطعات غير المنظمة، تُعطى الأولوية عموماً للقادم من اليمين ما لم توجد شاخصة تحدد خلاف ذلك.",
  },
  {
    id: 2,
    category: "السرعة والأمان",
    text: "ما الهدف الأساسي من ترك مسافة أمان كافية خلف المركبة الأمامية؟",
    options: [
      "تجاوز المركبات بسهولة",
      "إتاحة وقت كافٍ للتوقف الآمن عند التوقف المفاجئ",
      "توفير استهلاك الوقود فقط",
      "تجنب استخدام الإشارات الضوئية",
    ],
    answer: 1,
    explanation:
      "مسافة الأمان تمنح السائق زمن رد الفعل ومسافة الكبح اللازمة لتفادي الاصطدام.",
  },
  {
    id: 3,
    category: "إشارات المرور",
    text: "ماذا تعني الإشارة الضوئية الصفراء المتقطعة عند التقاطع؟",
    options: [
      "التوقف الإجباري التام وعدم الحركة",
      "الانتباه والحذر مع إمكانية العبور بعد التأكد من خلو الطريق",
      "السماح بالانعطاف لليسار فقط",
      "تعطل الإشارة بالكامل وإغلاق الطريق",
    ],
    answer: 1,
    explanation:
      "الضوء الأصفر المتقطع ينبه السائق للاقتراب بحذر وإعطاء الأولوية عند الضرورة.",
  },
  {
    id: 4,
    category: "الأولويات المرورية",
    text: "عند الاقتراب من دوار مروري، لمن تكون الأولوية عادةً؟",
    options: [
      "للمركبات القادمة من اليسار خارج الدوار",
      "للمركبات الموجودة داخل الدوار مسبقاً",
      "للمركبات المتجهة نحو اليمين فقط",
      "للمركبات ذات السرعة الأعلى",
    ],
    answer: 1,
    explanation:
      "المركبات التي تسير داخل الدوار لها الأولوية على المركبات التي تستعد للدخول إليه.",
  },
  {
    id: 5,
    category: "الأولويات المرورية",
    text: "متى يجب إعطاء الأولوية لمركبات الطوارئ (الإسعاف، الإطفاء، الشرطة)؟",
    options: [
      "فقط عندما تكون على الطريق السريع",
      "عند تشغيل المنبهات الضوئية أو الصوتية أثناء أداء مهمة",
      "فقط إذا كانت خلفك مباشرة",
      "بعد إتمام الانعطاف فقط",
    ],
    answer: 1,
    explanation:
      "يجب إفساح الطريق فوراً وبأمان لمركبات الطوارئ عند تفعيل إشارات التنبيه الضوئية أو الصوتية.",
  },
  {
    id: 6,
    category: "الأولويات المرورية",
    text: "عند وجود ممر مشاة محدد وغير منظم بإشارة ضوئية، ما التصرف الصحيح؟",
    options: [
      "الاستمرار بالسرعة نفسها مع إطلاق المنبه",
      "التباطؤ والتوقف لإعطاء الأولوية للمشاة العابرين أو الذين يستعدون للعبور",
      "التجاوز من يسار المركبات المتوقفة عند الممر",
      "المرور إذا كان عدد المشاة أقل من شخصين",
    ],
    answer: 1,
    explanation:
      "للمشاة أولوية العبور الآمن في ممرات المشاة المخصصة، ويجب التوقف لإتاحة الفرصة لهم.",
  },
  {
    id: 7,
    category: "السرعة والأمان",
    text: "كيف تؤثر الطرق المبللة أو الزلقة على مسافة التوقف؟",
    options: [
      "تقلل مسافة التوقف بسبب برودة الإطارات",
      "لا تؤثر على مسافة التوقف إذا كانت الفرامل جيدة",
      "تزيد مسافة التوقف بشكل ملحوظ وتقلل تماسك الإطارات",
      "تمنع انزلاق المركبة عند الكبح المفاجئ",
    ],
    answer: 2,
    explanation:
      "انخفاض احتكاك الإطارات مع الطريق المبلل أو الزلق يجعل المركبة تحتاج لمسافة أطول للتوقف بأمان.",
  },
  {
    id: 8,
    category: "السرعة والأمان",
    text: "ما الإجراء الصحيح قبل تغيير المسار أو الانعطاف؟",
    options: [
      "الانعطاف فوراً دون إشارة إذا كان الطريق يبدو خالياً",
      "النظر في المرايا، فحص النقطة العمياء، وتشغيل الإشارة بوقت كافٍ",
      "الضغط على المكابح بقوة داخل المسار الحالي",
      "إطفاء الأنوار الأمامية مؤقتاً",
    ],
    answer: 1,
    explanation:
      "الفحص البصري للمرايا والنقطة العمياء مع تشغيل الإشارة يضمن تنبيهاً مبكراً وتفادياً للاصطدام الجانبي.",
  },
  {
    id: 9,
    category: "السرعة والأمان",
    text: "لماذا يُعد ضبط المرايا وفحص النقطة العمياء أمراً حاسماً؟",
    options: [
      "لتقليل استهلاك الوقود على الطرق السريعة",
      "لرؤية المركبات أو الدراجات التي لا تظهر في المرايا الجانبية بوضوح",
      "لزيادة سرعة المركبة أثناء التجاوز",
      "لتجنب استخدام غمازات الاتجاه",
    ],
    answer: 1,
    explanation:
      "النقطة العمياء منطقة لا تغطيها المرايا بالكامل، وفحصها بالالتفات السريع يقلل حوادث تغيير المسار.",
  },
  {
    id: 10,
    category: "السرعة والأمان",
    text: "ما التصرف السليم عند القيادة ليلاً في طريق قليل الإضاءة؟",
    options: [
      "الاعتماد على أضواء الانتظار فقط",
      "تخفيف السرعة واستخدام الإضاءة المناسبة دون إبهار السائقين المقابلين",
      "زيادة السرعة لإنهاء الرحلة بسرعة",
      "إغلاق النوافذ بالكامل لتقليل الضوضاء",
    ],
    answer: 1,
    explanation:
      "تراجع الرؤية ليلاً يتطلب سرعة تتناسب مع مدى وضوح الطريق ومراعاة عدم إزعاج السائقين الآخرين بالضوء العالي.",
  },
  {
    id: 11,
    category: "إشارات المرور",
    text: "ماذا تعني الإشارة الضوئية الحمراء الثابتة؟",
    options: [
      "التباطؤ والاستعداد للانطلاق",
      "التوقف التام خلف خط التوقف وعدم تجاوز التقاطع",
      "السماح بالمرور إذا لم توجد مركبات قادمة",
      "السماح بالمرور المستمر للمركبات المتجهة للأمام فقط",
    ],
    answer: 1,
    explanation:
      "الضوء الأحمر الثابت يوجب التوقف الكامل قبل خط الوقوف أو التقاطع حتى يُسمح بالمرور نظامياً.",
  },
  {
    id: 12,
    category: "إشارات المرور",
    text: "ما دلالة شاخصة 'إعطاء الأولوية' (المثلث المقلوب)؟",
    options: [
      "الاستمرار دون توقف أو تخفيف سرعة",
      "التهدئة والاستعداد للتوقف لإعطاء الأولوية لحركة السير على الطريق المتقاطع",
      "ممنوع الدخول نهائياً في جميع الأوقات",
      "أولوية مطلقة لك على جميع المركبات",
    ],
    answer: 1,
    explanation:
      "تشير هذه الشاخصة إلى وجوب إعطاء الأفضلية للمركبات القادمة في مسار الأولوية والتوقف عند الحاجة.",
  },
  {
    id: 13,
    category: "إشارات المرور",
    text: "ما معنى وجود خط أصفر متصل في منتصف الطريق؟",
    options: [
      "يُسمح بالتجاوز في أي وقت",
      "يُمنع تجاوز الخط أو تخطي المركبات في الاتجاه المعاكس",
      "يشير إلى موقف حافلات فقط",
      "يعني أن الطريق باتجاه واحد فقط",
    ],
    answer: 1,
    explanation:
      "الخط المستمر الفاصل بين المسارات يُمنع عبوره أو التجاوز من فوقه حفاظاً على سلامة حركة المرور.",
  },
  {
    id: 14,
    category: "إشارات المرور",
    text: "إذا تعارضت إشارة شرطي المرور اليدوية مع الإشارة الضوئية، أيهما يُتبع؟",
    options: [
      "الإشارة الضوئية دائماً",
      "إشارة شرطي المرور لأنها توجّه الحركة الميدانية مباشرة",
      "إطلاق المنبه والمرور بحذر",
      "تجاهل كليهما واتباع المركبة الأمامية",
    ],
    answer: 1,
    explanation:
      "توجيهات رجل المرور الميداني تتقدم على الإشارة الضوئية لتنظيم الازدحام أو الحالات الطارئة.",
  },
  {
    id: 15,
    category: "إشارات المرور",
    text: "ما الذي تشير إليه الشاخصات التحذيرية ذات الشكل المثلث غالباً؟",
    options: [
      "إلزامية تنفيذ حركة معينة فوراً",
      "تنبيه السائق مسبقاً بوجود خطر أو حالة طريق تستدعي الحذر",
      "تحديد رسوم المرور على الطريق",
      "الإعلان عن محطات الوقود فقط",
    ],
    answer: 1,
    explanation:
      "الشاخصات التحذيرية تمنح السائق إنذاراً مبكراً حول منعطفات أو تقاطعات أو ظروف تتطلب انتباهاً أعلى.",
  },
];

export default function QuestionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("الكل");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [confirmedIds, setConfirmedIds] = useState<Record<number, boolean>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === "الكل") return questionsData;
    return questionsData.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentIndex(0);
    setShowSummary(false);
  }, [selectedCategory]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (confirmedIds[questionId]) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleConfirmAnswer = (questionId: number) => {
    if (selectedAnswers[questionId] === undefined) return;
    setConfirmedIds((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setConfirmedIds({});
    setCurrentIndex(0);
    setShowSummary(false);
    setSelectedCategory("الكل");
  };

  const confirmedCount = Object.keys(confirmedIds).length;
  const correctCount = questionsData.filter(
    (q) => confirmedIds[q.id] && selectedAnswers[q.id] === q.answer
  ).length;
  const progressPercent = Math.round(
    (confirmedCount / questionsData.length) * 100
  );
  const hasPassed = correctCount >= PASSING_SCORE;
  const isAllConfirmed = confirmedCount === questionsData.length;

  const chosenOption = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;
  const isCurrentConfirmed = currentQuestion ? Boolean(confirmedIds[currentQuestion.id]) : false;
  const isCurrentCorrect =
    currentQuestion && isCurrentConfirmed && chosenOption === currentQuestion.answer;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2B151A] py-8 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* ترويسة الصفحة ولوحة التقدم */}
        <header className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                اختبار الأتمتة النظري • {questionsData.length} أسئلة • حد النجاح{" "}
                {PASSING_SCORE}/{questionsData.length}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#6D1A2B] pt-1">
                الأسئلة النظرية للقيادة
              </h1>
              <p className="text-sm text-[#5C3A42]">
                اختر الإجابة ثم اضغط &quot;تأكيد الإجابة&quot; للانتقال إلى السؤال التالي.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              {confirmedCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-xl text-sm font-semibold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
                >
                  إعادة الاختبار
                </button>
              )}
              <Link
                href="/Tareqi"
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                العودة إلى طريقي
              </Link>
            </div>
          </div>

          {/* مؤشرات التقدم */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-3.5">
              <p className="text-xs text-[#6E4B53]">الأسئلة المؤكدة</p>
              <p className="text-lg sm:text-xl font-bold text-[#6D1A2B] mt-0.5">
                {confirmedCount} / {questionsData.length}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-3.5">
              <p className="text-xs text-[#6E4B53]">الإجابات الصحيحة</p>
              <p className="text-lg sm:text-xl font-bold text-[#6D1A2B] mt-0.5">
                {correctCount} / {questionsData.length}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-3.5">
              <p className="text-xs text-[#6E4B53]">نسبة الإنجاز</p>
              <p className="text-lg sm:text-xl font-bold text-[#6D1A2B] mt-0.5">
                {progressPercent}%
              </p>
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#E5D8C5] overflow-hidden">
            <div
              className="h-full bg-[#6D1A2B] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>

        {/* شريط تصفية التصنيفات */}
        <nav
          aria-label="تصنيفات الأسئلة"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                  isActive
                    ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B] shadow-sm"
                    : "bg-[#F3ECE0] text-[#4A262F] border-[#DECDB6] hover:border-[#6D1A2B] hover:text-[#6D1A2B]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* عرض السؤال الحالي أو ملخص النتيجة */}
        {!showSummary && currentQuestion ? (
          <section className="rounded-2xl bg-[#F3ECE0]/85 border border-[#E2D3BE] p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center px-3 h-8 rounded-lg bg-[#6D1A2B] text-[#FAF6F0] text-xs sm:text-sm font-bold">
                  سؤال {currentIndex + 1} من {filteredQuestions.length}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAF6F0] text-[#6D1A2B] border border-[#DECDB6]">
                  {currentQuestion.category}
                </span>
              </div>

              {isCurrentConfirmed && (
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    isCurrentCorrect
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      : "bg-[#6D1A2B]/15 text-[#6D1A2B] border border-[#6D1A2B]/30"
                  }`}
                >
                  {isCurrentCorrect ? "إجابة صحيحة" : "إجابة غير صحيحة"}
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-bold leading-relaxed text-[#2B151A]">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-1 gap-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = chosenOption === idx;
                const isCorrectOption = currentQuestion.answer === idx;

                let optionStyle =
                  "bg-[#FAF6F0] text-[#2B151A] border-[#DECDB6] hover:border-[#6D1A2B] hover:bg-[#F7F0E4]";

                if (isCurrentConfirmed) {
                  if (isCorrectOption) {
                    optionStyle =
                      "bg-emerald-50 text-emerald-950 border-emerald-600 font-semibold ring-1 ring-emerald-600/30";
                  } else if (isSelected) {
                    optionStyle =
                      "bg-[#6D1A2B] text-[#FAF6F0] border-[#52121F] font-semibold";
                  } else {
                    optionStyle =
                      "bg-[#FAF6F0]/60 text-[#6E4B53] border-[#E5D8C5] opacity-75";
                  }
                } else if (isSelected) {
                  optionStyle =
                    "bg-[#6D1A2B]/10 text-[#2B151A] border-[#6D1A2B] ring-2 ring-[#6D1A2B]/25 font-semibold";
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isCurrentConfirmed}
                    onClick={() => handleSelectOption(currentQuestion.id, idx)}
                    className={`w-full text-right px-4 py-3 rounded-xl border text-sm sm:text-base transition flex items-center justify-between gap-3 ${optionStyle} ${
                      isCurrentConfirmed ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <span>{option}</span>
                    <span className="text-xs font-bold opacity-75">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {isCurrentConfirmed && (
              <div className="rounded-xl bg-[#FAF6F0] border-r-4 border-r-[#6D1A2B] border border-[#E2D3BE] p-4 text-sm text-[#3B1E25] leading-relaxed">
                <span className="font-bold text-[#6D1A2B] ml-1">الشرح:</span>
                {currentQuestion.explanation}
              </div>
            )}

            {/* أزرار تأكيد الإجابة والانتقال للسؤال التالي */}
            <div className="flex items-center justify-between pt-2 border-t border-[#E2D3BE]">
              {!isCurrentConfirmed ? (
                <button
                  type="button"
                  disabled={chosenOption === undefined}
                  onClick={() => handleConfirmAnswer(currentQuestion.id)}
                  className={`mr-auto px-6 py-3 rounded-xl text-sm sm:text-base font-bold transition ${
                    chosenOption !== undefined
                      ? "bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] cursor-pointer shadow-sm"
                      : "bg-[#D8CBB8] text-[#7D666B] cursor-not-allowed"
                  }`}
                >
                  تأكيد الإجابة
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="mr-auto px-6 py-3 rounded-xl text-sm sm:text-base font-bold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer shadow-sm"
                >
                  {currentIndex < filteredQuestions.length - 1
                    ? "السؤال التالي ←"
                    : "عرض النتيجة النهائية"}
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 sm:p-8 shadow-sm text-center space-y-4">
            <h2 className="text-2xl font-extrabold text-[#6D1A2B]">
              أنهيت أسئلة قسم &quot;{selectedCategory}&quot;
            </h2>
            <p className="text-sm sm:text-base text-[#4A262F]">
              مجموع إجاباتك الصحيحة المؤكدة في الاختبار الكامل:{" "}
              <span className="font-bold text-[#6D1A2B]">
                {correctCount} من {questionsData.length}
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setCurrentIndex(0);
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
              >
                مراجعة الأسئلة من البداية
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer"
              >
                بدء اختبار جديد
              </button>
            </div>
          </section>
        )}

        {/* قسم النتيجة النهائية والانتقال للفحص العملي عند الوصول لـ 10/15 أو أكثر */}
        <footer className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 shadow-sm">
          {hasPassed ? (
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div className="space-y-1.5">
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                  تم اجتياز الاختبار النظري بنجاح
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#6D1A2B]">
                  مبروك! حققت {correctCount} من {questionsData.length} إجابات
                  صحيحة
                </h2>
                <p className="text-sm text-[#4A262F]">
                  أصبحت مؤهلاً الآن للانتقال إلى صفحة تحديد موعد الفحص العملي.
                </p>
              </div>

              <Link
                href={PRACTICAL_EXAM_PATH}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#6D1A2B] text-[#FAF6F0] font-bold text-sm sm:text-base hover:bg-[#52121F] transition shadow-sm shrink-0"
              >
                تحديد موعد الفحص العملي ←
              </Link>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-bold text-[#2B151A]">
                  نتيجتك الحالية: {correctCount} من {questionsData.length}
                </h2>
                <p className="text-sm text-[#5C3A42]">
                  {isAllConfirmed
                    ? `تحتاج إلى ${PASSING_SCORE} إجابات صحيحة على الأقل للانتقال إلى تحديد موعد الفحص العملي.`
                    : `أكّد إجاباتك للوصول إلى ${PASSING_SCORE} إجابات صحيحة من أصل ${questionsData.length} لفتح خيار تحديد موعد الفحص العملي.`}
                </p>
              </div>

              {isAllConfirmed && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-3 rounded-xl text-sm font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer shrink-0"
                >
                  إعادة المحاولة
                </button>
              )}
            </div>
          )}
        </footer>
      </div>
    </main>
  );
}