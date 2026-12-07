"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

interface Question {
  id: number;
  category: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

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
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>(
    {}
  );

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === "الكل") return questionsData;
    return questionsData.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSelectedCategory("الكل");
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questionsData.filter(
    (q) => selectedAnswers[q.id] === q.answer
  ).length;
  const progressPercent = Math.round(
    (answeredCount / questionsData.length) * 100
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2B151A] py-10 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* ترويسة الصفحة ولوحة الأتمتة */}
        <header className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                اختبار الأتمتة النظري • {questionsData.length} أسئلة
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#6D1A2B] pt-1">
                الأسئلة النظرية للقيادة
              </h1>
              <p className="text-sm text-[#5C3A42]">
                اختر الإجابة المناسبة لكل سؤال لمعرفة النتيجة والشرح التوضيحي
                مباشرةً.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-center">
              {answeredCount > 0 && (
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

          {/* مؤشرات التقدم والنتيجة */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4">
              <p className="text-xs text-[#6E4B53]">الأسئلة المجابة</p>
              <p className="text-xl font-bold text-[#6D1A2B] mt-1">
                {answeredCount} / {questionsData.length}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4">
              <p className="text-xs text-[#6E4B53]">الإجابات الصحيحة</p>
              <p className="text-xl font-bold text-[#6D1A2B] mt-1">
                {correctCount} / {questionsData.length}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4">
              <p className="text-xs text-[#6E4B53]">نسبة الإنجاز</p>
              <p className="text-xl font-bold text-[#6D1A2B] mt-1">
                {progressPercent}%
              </p>
            </div>
          </div>

          {/* شريط التقدم */}
          <div className="space-y-1.5">
            <div className="w-full h-2.5 rounded-full bg-[#E5D8C5] overflow-hidden">
              <div
                className="h-full bg-[#6D1A2B] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </header>

        {/* شريط تصفية التصنيفات */}
        <nav
          aria-label="تصنيفات الأسئلة"
          className="flex flex-wrap items-center gap-2.5"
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

        {/* قائمة الأسئلة */}
        <section className="space-y-5">
          {filteredQuestions.map((question, index) => {
            const chosen = selectedAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isUserCorrect = isAnswered && chosen === question.answer;

            return (
              <article
                key={question.id}
                className="rounded-2xl bg-[#F3ECE0]/75 border border-[#E2D3BE] p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#6D1A2B] text-[#FAF6F0] text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAF6F0] text-[#6D1A2B] border border-[#DECDB6]">
                      {question.category}
                    </span>
                  </div>

                  {isAnswered && (
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        isUserCorrect
                          ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                          : "bg-[#6D1A2B]/15 text-[#6D1A2B] border border-[#6D1A2B]/30"
                      }`}
                    >
                      {isUserCorrect ? "إجابة صحيحة" : "إجابة غير صحيحة"}
                    </span>
                  )}
                </div>

                <h2 className="text-base sm:text-lg font-bold leading-relaxed text-[#2B151A]">
                  {question.text}
                </h2>

                <div className="grid grid-cols-1 gap-2.5">
                  {question.options.map((option, idx) => {
                    const isSelected = chosen === idx;
                    const isCorrectOption = question.answer === idx;

                    let optionStyle =
                      "bg-[#FAF6F0] text-[#2B151A] border-[#DECDB6] hover:border-[#6D1A2B] hover:bg-[#F7F0E4]";

                    if (isAnswered) {
                      if (isCorrectOption) {
                        optionStyle =
                          "bg-emerald-50 text-emerald-950 border-emerald-600 font-semibold ring-1 ring-emerald-600/30";
                      } else if (isSelected) {
                        optionStyle =
                          "bg-[#6D1A2B] text-[#FAF6F0] border-[#52121F] font-semibold";
                      } else {
                        optionStyle =
                          "bg-[#FAF6F0]/60 text-[#6E4B53] border-[#E5D8C5] opacity-80";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(question.id, idx)}
                        className={`w-full text-right px-4 py-3 rounded-xl border text-sm sm:text-base transition flex items-center justify-between gap-3 cursor-pointer ${optionStyle}`}
                      >
                        <span>{option}</span>
                        <span className="text-xs font-bold opacity-75">
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="rounded-xl bg-[#FAF6F0] border-r-4 border-r-[#6D1A2B] border border-[#E2D3BE] p-4 text-sm text-[#3B1E25] leading-relaxed">
                    <span className="font-bold text-[#6D1A2B] ml-1">
                      الشرح:
                    </span>
                    {question.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}