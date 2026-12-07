"use client";

import React, { useState } from "react";

interface SubComponent {
  title: string;
  role: string;
}

interface PartDetail {
  id: string;
  name: string;
  badge: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  summary: string;
  subComponents: SubComponent[];
  keyPoints: string[];
  maintenanceTip: string;
}

const MECHANICAL_PARTS: PartDetail[] = [
  {
    id: "engine",
    name: "المحرك (Engine)",
    badge: "قلب السيارة ومركز القدرة",
    imageUrl:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTW25em1tyKnar_mtF2hCkqhyfVVPeHf6sgUoFovAC3oLPlHYkGIFiU6FfvWYPD2sehtTe0sALi4tI16x8",
    imageAlt: "مخطط يوضح أجزاء السيارة ذات الاحتراق الداخلي ومنظوماتها",
    imageCaption: "منظومة المحرك وأجزاء السيارة المرتبطة به",
    summary:
      "يحوّل الطاقة الحرارية الناتجة عن احتراق خليط الهواء والوقود داخل الأسطوانات إلى حركة دورانية ميكانيكية تنتقل عبر ناقل الحركة إلى العجلات، ويعمل وفق الأشواط الأربعة (السحب، الضغط، القدرة/الاشتعال، العادم).",
    subComponents: [
      {
        title: "كتلة الأسطوانات (Engine Block)",
        role: "الهيكل الأساسي الذي يضم الأسطوانات وممرات تبريد وتزييت مدمجة.",
      },
      {
        title: "المكابس وحلقاتها (Pistons & Piston Rings)",
        role: "تضغط الخليط وتنقل قوة الاحتراق؛ تمنع الحلقات تسرب الغازات ودخول الزيت إلى غرفة الاحتراق.",
      },
      {
        title: "عمود المرفق (Crankshaft)",
        role: "يحوّل الحركة الترددية للمكابس إلى عزم دوران مستمر.",
      },
      {
        title: "رأس الأسطوانات والصمامات وعمود الكامات",
        role: "يتحكم في فتح وإغلاق صمامات السحب والعادم بدقة متزامنة مع حركة المكابس.",
      },
    ],
    keyPoints: [
      "توازن الضغط والحرارة داخل الأسطوانات يحدد كفاءة العزم واستهلاك الوقود",
      "سلامة حلقات المكبس وصمامات الإحكام تمنع فقدان الضغط أو الدخان",
      "دقة توقيت عمود الكامات تحمي الصمامات والمكابس من التلامس الضار",
    ],
    maintenanceTip:
      "راقب مؤشر الحرارة باستمرار، والتزم بمواعيد استبدال سير أو سلسلة التوقيت، وتفقد أي أصوات أو اهتزازات غير معتادة.",
  },
  {
    id: "oil-filter",
    name: "مصفاية الزيت (Oil Filter)",
    badge: "حماية دورة التزييت",
    imageUrl:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRLPm1HnMhYXq2cuPZOvCu7T9rQY31bT7nb3tQVZPYaAaz3kIUmHntTTbQEcczUVrIZTmiTww-03zKJ07s",
    imageAlt: "مصفاية زيت السيارة المعدنية وحلقة الإحكام",
    imageCaption: "مصفاية زيت المحرك (Oil Filter)",
    summary:
      "تنقي زيت المحرك باستمرار من البُرادة المعدنية الدقيقة، الرواسب الكربونية، والشوائب المتكوّنة أثناء الاحتراق والاحتكاك قبل عودة الزيت إلى الأجزاء المتحركة.",
    subComponents: [
      {
        title: "وسط الترشيح (Filter Media)",
        role: "شبكة ألياف أو ورق معالج تحتجز الشوائب الدقيقة مع السماح بتدفق الزيت.",
      },
      {
        title: "صمام التحويل (Bypass Valve)",
        role: "يفتح عند برودة الزيت الشديدة أو انسداد المصفاية لتأمين وصول الزيت للمحرك.",
      },
      {
        title: "صمام منع الرجوع (Anti-Drainback Valve)",
        role: "يمنع رجوع الزيت إلى الكارتير بعد إطفاء المحرك لسرعة وصوله عند التشغيل التالي.",
      },
    ],
    keyPoints: [
      "تحمي المحامل (السبائك) وعمود الكامات وعمود المرفق من التآكل السريع",
      "تحافظ على نظافة دورة التزييت واستقرار ضغط الزيت",
      "تقلل الاحتكاك الداخلي وتساعد في خفض حرارة المحرك",
    ],
    maintenanceTip:
      "استبدل مصفاة الزيت مع كل غيار لزيت المحرك، واحرص على تشحيم حلقة الإحكام المطاطية بطبقة رقيقة من الزيت قبل التركيب.",
  },
  {
    id: "transmission",
    name: "ناقل الحركة (Gearbox / Transmission)",
    badge: "نقل وتوزيع العزم",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSvdjLx3bvKkwLYRvDaGPJg5_5ugxv3a8faazUy3xBUmkG_JVr2BK72UznvsBzJOqcbJ7-1-gSwWlIsm0w",
    imageAlt: "ناقل الحركة ومبدل السرعات داخل السيارة",
    imageCaption: "ناقل الحركة ومبدل السرعات",
    summary:
      "ينقل عزم الدوران الصادر من المحرك إلى العجلات بنسب تروس مختلفة توازن بين قوة التسارع العالية في السرعات المنخفضة والاقتصاد في الوقود على السرعات العالية.",
    subComponents: [
      {
        title: "مجموعة التروس والأعمدة (Gears & Shafts)",
        role: "تغيّر نسبة السرعة والعزم حسب ظروف الطريق والقيادة.",
      },
      {
        title: "القابض أو محول العزم (Clutch / Torque Converter)",
        role: "يفصل ويصل الحركة بسلاسة بين المحرك وناقل الحركة.",
      },
      {
        title: "زيت ناقل الحركة ومبرده",
        role: "يقلل الاحتكاك ويبرد التروس أثناء العمل المستمر.",
      },
    ],
    keyPoints: [
      "اختيار النسبة المناسبة يحافظ على دوران المحرك ضمن النطاق الفعّال",
      "سلاسة نقل الغيارات تعكس سلامة ضغط الزيت وحالة القابض أو الكلتشات",
      "ارتفاع حرارة زيت القير يسرّع تآكل الأجزاء الداخلية",
    ],
    maintenanceTip:
      "افحص مستوى ولون زيت ناقل الحركة وفق توصية المصنع، وتجنب تحميل السيارة فوق طاقتها أثناء الطلعات أو السحب.",
  },
  {
    id: "brakes",
    name: "نظام الفرامل (Braking System)",
    badge: "السلامة والتحكم بالتوقف",
    imageUrl:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSBQvK4CbPK5g9oMarmPdV520lcRZeUY5n4v2Lqx0mva588t_3WZ_I4mv7vkiHP6V1fBrOlWDPPvQ9cN2c",
    imageAlt: "مخطط مكونات نظام الفرامل ومانع الانغلاق ABS في السيارة",
    imageCaption: "مخطط مكونات نظام الفرامل ومنظومة ABS",
    summary:
      "يحوّل الطاقة الحركية للسيارة إلى طاقة حرارية عبر الاحتكاك لإبطاء السرعة أو إيقاف المركبة بأمان وثبات، ويدعمه نظام منع انغلاق العجلات (ABS) للحفاظ على التوجيه أثناء الكبح.",
    subComponents: [
      {
        title: "الأسطوانة الرئيسية ومعزز الفرامل (Master Cylinder & Booster)",
        role: "يضاعف قوة الضغط ويحوّل حركة الدواسة إلى ضغط هيدروليكي.",
      },
      {
        title: "الأقراص والبطانات / الفحمات (Rotors & Brake Pads)",
        role: "تولد قوة الاحتكاك اللازمة لإبطاء دوران العجلات.",
      },
      {
        title: "وحدة ومستشعرات ABS",
        role: "تمنع انغلاق العجلات على الطرق الزلقة أو عند الكبح المفاجئ.",
      },
    ],
    keyPoints: [
      "تآكل الفحمات أو استهلاك الأقراص يطيل مسافة التوقف ويسبب اهتزازاً أو صفير",
      "جودة زيت الفرامل وخلو الدائرة من الهواء يحافظان على صلابة واستجابة الدواسة",
      "سلامة حساسات العجلات تضمن عمل نظام ABS بكفاءة",
    ],
    maintenanceTip:
      "افحص سماكة فحمات الفرامل دورياً، واستبدل زيت الفرامل حسب الفترات الموصى بها، ولا تتجاهل أي صوت احتكاك معدني.",
  },
];

export default function MechanicsPage() {
  const [selectedId, setSelectedId] = useState<string>("engine");
  const currentPart =
    MECHANICAL_PARTS.find((item) => item.id === selectedId) ??
    MECHANICAL_PARTS[0];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#FBF7F2] text-[#2B1A1E] antialiased selection:bg-[#6B1D2F] selection:text-[#FBF7F2]"
    >
      {/* الشريط العلوي */}
      <header className="bg-[#F3ECE2] border-b border-[#E2D4C3] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6B1D2F] text-[#FBF7F2] font-bold text-xl shadow-sm">
              ط
            </span>
            <div>
              <h1 className="text-lg font-extrabold text-[#521322]">
                الدليل الميكانيكي - طريقي
              </h1>
              <p className="text-xs text-[#6E545A]">
                المحرك، مصفاة الزيت، ناقل الحركة، ونظام الفرامل بالصور
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#6B1D2F]/10 text-[#6B1D2F] border border-[#6B1D2F]/20">
            قسم الميكانيك
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {/* المقدمة */}
        <section className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-[#521322] mb-2">
            أجزاء الميكانيك والصور التعريفية
          </h2>
          <p className="text-sm sm:text-base text-[#6E545A]">
            اختر الجزء الميكانيكي لعرض صورته التعريفية، مكوّناته الداخلية،
            ونصائح الصيانة الدورية.
          </p>
        </section>

        {/* أزرار التبديل */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {MECHANICAL_PARTS.map((part) => {
            const active = part.id === selectedId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedId(part.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#6B1D2F] text-[#FBF7F2] shadow-sm"
                    : "bg-[#F3ECE2] text-[#4A2B32] border border-[#DFD0BE] hover:border-[#6B1D2F] hover:text-[#6B1D2F]"
                }`}
              >
                {part.name}
              </button>
            );
          })}
        </div>

        {/* بطاقة التفاصيل الرئيسية */}
        <section className="bg-[#F3ECE2] rounded-2xl border border-[#E2D4C3] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2D4C3] pb-4">
            <h3 className="text-2xl font-extrabold text-[#521322]">
              {currentPart.name}
            </h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#6B1D2F] text-[#FBF7F2]">
              {currentPart.badge}
            </span>
          </div>

          {/* الصورة التعريفية للجزء المختار */}
          <figure className="bg-[#FBF7F2] rounded-2xl border border-[#E2D4C3] p-4">
            <img
              src={currentPart.imageUrl}
              alt={currentPart.imageAlt}
              className="w-full max-h-80 object-contain mx-auto rounded-xl"
            />
            <figcaption className="text-center text-xs sm:text-sm font-medium text-[#6E545A] mt-3">
              {currentPart.imageCaption}
            </figcaption>
          </figure>

          <p className="text-[#3A2429] leading-relaxed text-sm sm:text-base">
            {currentPart.summary}
          </p>

          {/* المكوّنات الداخلية التفصيلية */}
          <div>
            <h4 className="font-bold text-[#521322] mb-3 text-base">
              المكوّنات الداخلية ووظيفة كل جزء
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentPart.subComponents.map((sub, idx) => (
                <div
                  key={idx}
                  className="bg-[#FBF7F2] rounded-xl p-4 border border-[#E2D4C3]"
                >
                  <div className="font-bold text-sm text-[#6B1D2F] mb-1">
                    {sub.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3338] leading-relaxed">
                    {sub.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* النقاط الجوهرية ونصيحة الصيانة */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#FBF7F2] rounded-xl p-4 border border-[#E2D4C3]">
              <h4 className="font-bold text-[#521322] mb-2.5 text-sm">
                أبرز النقاط الفنية
              </h4>
              <ul className="space-y-2 text-sm text-[#4A3338]">
                {currentPart.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#6B1D2F] font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#6B1D2F] text-[#FBF7F2] rounded-xl p-4 border border-[#521322]">
              <h4 className="font-bold text-[#F3ECE2] mb-2 text-sm">
                نصيحة الصيانة
              </h4>
              <p className="text-sm text-[#FBF7F2]/95 leading-relaxed">
                {currentPart.maintenanceTip}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}