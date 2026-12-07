"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type VehicleKey = "private-car" | "taxi" | "bus" | "motorcycle" | "truck";

interface VehiclePartZone {
  id: string;
  label: string;
  shortTag: string;
  xPercent: number;
  yPercent: number;
  summary: string;
  drivingTip: string;
}

interface VehicleBlueprintItem {
  key: VehicleKey;
  title: string;
  badge: string;
  imageUrl: string;
  imageAlt: string;
  simpleImage?: boolean;
  purpose: string;
  licenseNote: string;
  zones: VehiclePartZone[];
}

const VEHICLES_DATA: VehicleBlueprintItem[] = [
  {
    key: "private-car",
    title: "السيارة الخاصة",
    badge: "هيونداي أفانتي • خصوصي شائع في سورية",
    imageUrl:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "سيارة خاصة بسيطة وواضحة على الطريق",
    simpleImage: true,
    purpose:
      "سيارة سيدان عملية ومألوفة بكثرة في الشوارع السورية للتنقل الشخصي والعائلي والتدريب العملي.",
    licenseNote: "رخصة قيادة خصوصية (الفئة ب).",
    zones: [
      {
        id: "cabin",
        label: "مقصورة السائق والمرايا",
        shortTag: "1",
        xPercent: 48,
        yPercent: 45,
        summary: "المقود، المرايا، والعدادات الأساسية للتحكم الواضح والآمن.",
        drivingTip: "اضبط المقعد والمرايا قبل الانطلاق وراقب الزوايا بانتظام.",
      },
      {
        id: "front-lights",
        label: "المقدمة والمصابيح",
        shortTag: "2",
        xPercent: 74,
        yPercent: 58,
        summary: "المصابيح الأمامية والغمازات لتوضيح الرؤية واتجاه الحركة.",
        drivingTip: "شغّل الغماز قبل الانعطاف أو تغيير المسار في الشوارع المزدحمة.",
      },
      {
        id: "wheels-brakes",
        label: "العجلات والمكابح",
        shortTag: "3",
        xPercent: 62,
        yPercent: 74,
        summary: "العجلات والمكابح لتأمين التوقف والثبات على مختلف أنواع الطرق.",
        drivingTip: "خفف السرعة مسبقاً عند المطبات والتقاطعات وحافظ على مسافة أمان.",
      },
    ],
  },
  {
    key: "taxi",
    title: "سيارة التكسي",
    badge: "أجرة صفراء • نقل داخل المدينة",
    imageUrl:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "سيارة تكسي أجرة صفراء بسيطة",
    simpleImage: true,
    purpose: "سيارة تكسي أجرة صفراء لنقل الركاب داخل المدينة مع توقفات متكررة.",
    licenseNote: "التوقف الآمن بجانب الرصيف وعدم إعاقة حركة السير.",
    zones: [
      {
        id: "driver-zone",
        label: "مقعد السائق والعداد",
        shortTag: "1",
        xPercent: 48,
        yPercent: 45,
        summary: "مكان السائق للتحكم بالمسار ومتابعة العداد أو الرحلة بوضوح.",
        drivingTip: "حدّد وجهتك قبل التحرك وحافظ على تركيزك الكامل في الطريق.",
      },
      {
        id: "passenger-doors",
        label: "أبواب الركاب",
        shortTag: "2",
        xPercent: 36,
        yPercent: 56,
        summary: "لصعود الركاب ونزولهم بسهولة من الجانب الآمن للطريق.",
        drivingTip: "توقف بجانب الرصيف وتأكد من إغلاق الأبواب قبل التحرك.",
      },
      {
        id: "braking-system",
        label: "المكابح والإطارات",
        shortTag: "3",
        xPercent: 64,
        yPercent: 74,
        summary: "تساعد على التوقف الهادئ والمتكرر وسط حركة السير اليومية.",
        drivingTip: "تجنب التوقف المفاجئ واترك مسافة أمان كافية خلف المركبات.",
      },
    ],
  },
  {
    key: "bus",
    title: "الباص (حافلة الركاب)",
    badge: "نقل جماعي • خطوط ومدن",
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "باص نقل ركاب واضح وعملي على الطريق",
    simpleImage: true,
    purpose: "حافلة نقل ركاب للخطوط الداخلية والضواحي تتطلب انتباهاً للركاب والأبعاد.",
    licenseNote: "فئة رخصة مناسبة للحافلات مع مراعاة مسارات الدوران الواسعة.",
    zones: [
      {
        id: "bus-cockpit",
        label: "قمرة السائق والمرايا",
        shortTag: "1",
        xPercent: 73,
        yPercent: 45,
        summary: "مقعد قيادة مرتفع مع مرايا جانبية لكشف محيط الحافلة والزوايا.",
        drivingTip: "راقب المرايا باستمرار قبل تغيير المسار أو التوقف.",
      },
      {
        id: "bus-doors",
        label: "أبواب الصعود والنزول",
        shortTag: "2",
        xPercent: 60,
        yPercent: 58,
        summary: "مخصصة لصعود الركاب ونزولهم بأمان عند المواقف المحددة.",
        drivingTip: "لا تتحرك قبل إغلاق الأبواب بالكامل واستقرار الركاب.",
      },
      {
        id: "swing-chassis",
        label: "الهيكل الطويل والانعطاف",
        shortTag: "3",
        xPercent: 28,
        yPercent: 60,
        summary: "طول الحافلة يتطلب حساب مساحة كافية عند المنعطفات والدوارات.",
        drivingTip: "تجنب الدوران الحاد في الممرات الضيقة وراقب مؤخرة الباص.",
      },
    ],
  },
  {
    key: "motorcycle",
    title: "الدراجة النارية",
    badge: "دراجة يومية • تنقل سريع ومرن",
    imageUrl:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "دراجة نارية واضحة للتنقل اليومي",
    simpleImage: true,
    purpose: "دراجة نارية خفيفة شائعة للتنقل اليومي في الأحياء والطرق العادية.",
    licenseNote: "ارتداء الخوذة الواقية والالتزام بالمسار والسرعة الآمنة.",
    zones: [
      {
        id: "handlebar-controls",
        label: "المقود والمكابح",
        shortTag: "1",
        xPercent: 57,
        yPercent: 40,
        summary: "أدوات التوجيه والسرعة والمكابح الأمامية والخلفية للتحكم بالتوازن.",
        drivingTip: "استخدم المكابح بتوازن وهدوء لتجنب الانزلاق على الطرق غير الممهدة.",
      },
      {
        id: "two-wheels-grip",
        label: "العجلتان والثبات",
        shortTag: "2",
        xPercent: 34,
        yPercent: 72,
        summary: "نقطتا التماس مع الطريق وتتأثران بالحصى أو الحفر أو الرطوبة.",
        drivingTip: "انتبه للحفر والأسطح الزلقة ولا تقترب كثيراً من حافة الرصيف.",
      },
      {
        id: "lane-positioning",
        label: "التموضع والوضوح في السير",
        shortTag: "3",
        xPercent: 66,
        yPercent: 56,
        summary: "الوقوف والقيادة في موقع واضح يساعد السائقين الآخرين على رؤيتك.",
        drivingTip: "تجنب النقاط العمياء للسيارات والشاحنات ولا تتجاوز في أماكن ضيقة.",
      },
    ],
  },
  {
    key: "truck",
    title: "الشاحنات",
    badge: "نقل بضائع • أوزان وحمولات",
    imageUrl:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "شاحنة نقل بضائع واضحة على الطريق",
    simpleImage: true,
    purpose: "شاحنات نقل البضائع والمواد اليومية التي تحتاج لمسافة أمان وتوازن للحمولة.",
    licenseNote: "رخصة فئة مناسبة لحمولة الشاحنة والالتزام بحدود الوزن والارتفاع.",
    zones: [
      {
        id: "truck-cab-mirrors",
        label: "كابينة السائق والمرايا",
        shortTag: "1",
        xPercent: 70,
        yPercent: 46,
        summary: "موقع السائق مع مرايا واسعة لتغطية الجوانب وتقليل الزوايا غير المرئية.",
        drivingTip: "تحقق من المرايا الجانبية قبل أي انعطاف أو توقف أو رجوع للخلف.",
      },
      {
        id: "cargo-body",
        label: "صندوق الحمولة والتوازن",
        shortTag: "2",
        xPercent: 38,
        yPercent: 48,
        summary: "مكان تحميل البضائع ويجب أن تكون الحمولة موزعة ومتماسكة بأمان.",
        drivingTip: "تأكد من تثبيت الحمولة جيداً وعدم تجاوز الوزن أو الارتفاع المسموح.",
      },
      {
        id: "truck-brakes-axles",
        label: "المحاور والمكابح",
        shortTag: "3",
        xPercent: 58,
        yPercent: 75,
        summary: "تتحمل أوزاناً أكبر وتحتاج لمسافة توقف أطول خاصة عند المنحدرات.",
        drivingTip: "اترك مسافة أمان أطول وتجنب التوقف المفاجئ أو السرعة في النزول.",
      },
    ],
  },
];

export default function VehicleBlueprintPage() {
  const [selectedVehicleKey, setSelectedVehicleKey] =
    useState<VehicleKey>("private-car");

  const activeVehicle = useMemo(
    () =>
      VEHICLES_DATA.find((v) => v.key === selectedVehicleKey) ||
      VEHICLES_DATA[0],
    [selectedVehicleKey]
  );

  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    VEHICLES_DATA[0].zones[0].id
  );

  const handleSelectVehicle = (key: VehicleKey) => {
    setSelectedVehicleKey(key);
    const target = VEHICLES_DATA.find((v) => v.key === key);
    if (target && target.zones.length > 0) {
      setSelectedZoneId(target.zones[0].id);
    }
  };

  const activeZone = useMemo(
    () =>
      activeVehicle.zones.find((z) => z.id === selectedZoneId) ||
      activeVehicle.zones[0],
    [activeVehicle, selectedZoneId]
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* الترويسة واختيار نوع المركبة */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                مخطط تفاعلي للمركبات • منصة طريقي
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                أقسام المركبات: سيارة خاصة (أفانتي)، تكسي أجرة صفراء، باص، دراجة، وشاحنات
              </h1>
              <p className="text-sm text-[#4A3525] leading-relaxed">
                اختر نوع المركبة ثم اضغط على أي قسم في المخطط أو القائمة للتعرف على وظيفته وأهم
                إرشادات القيادة والسلامة الخاصة به.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <Link
                href="/Tareqi/PracticalExam"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
              >
                الفحص العملي
              </Link>
              <Link
                href="/Tareqi/Signs"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                إشارات المرور ←
              </Link>
            </div>
          </div>

          {/* أزرار التبديل بين المركبات الخمس */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {VEHICLES_DATA.map((vehicle) => {
              const isSelected = vehicle.key === activeVehicle.key;
              return (
                <button
                  key={vehicle.key}
                  type="button"
                  onClick={() => handleSelectVehicle(vehicle.key)}
                  className={`text-right rounded-2xl p-4 border transition cursor-pointer space-y-1 ${
                    isSelected
                      ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B] shadow-xs"
                      : "bg-[#FAF6F0] text-[#2C1E14] border-[#D7C0A3] hover:border-[#6D1A2B]"
                  }`}
                >
                  <div className="text-base font-extrabold">{vehicle.title}</div>
                  <div
                    className={`text-xs font-semibold ${
                      isSelected ? "text-[#FAF6F0]/85" : "text-[#5D4037]"
                    }`}
                  >
                    {vehicle.badge}
                  </div>
                </button>
              );
            })}
          </div>
        </header>

        {/* المخطط التفاعلي بالصورة + تفاصيل القسم المحدد */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* لوحة الصورة التفاعلية */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold text-[#6D1A2B]">
                  مخطط {activeVehicle.title}
                </h2>
                <p className="text-xs text-[#4A3525]">{activeVehicle.purpose}</p>
              </div>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FAF6F0] text-[#2C1E14] border border-[#D7C0A3]">
                {activeVehicle.zones.length} أقسام
              </span>
            </div>

            {/* حاوية الصورة مع نقاط تفاعلية */}
            <div
              className={`relative rounded-2xl overflow-hidden border border-[#D7C0A3] aspect-[16/10] ${
                activeVehicle.simpleImage ? "bg-[#FAF6F0]" : "bg-[#2C1E14]"
              }`}
            >
              <img
                src={activeVehicle.imageUrl}
                alt={activeVehicle.imageAlt}
                className="w-full h-full object-cover"
              />

              {activeVehicle.zones.map((zone) => {
                const isZoneActive = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    style={{
                      left: `${zone.xPercent}%`,
                      top: `${zone.yPercent}%`,
                    }}
                    aria-label={zone.label}
                    title={zone.label}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center border-2 transition cursor-pointer shadow-md ${
                      isZoneActive
                        ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#FAF6F0] scale-115 ring-4 ring-[#FAF6F0]/40"
                        : "bg-[#FAF6F0] text-[#2C1E14] border-[#6D1A2B] hover:scale-110"
                    }`}
                  >
                    {zone.shortTag}
                  </button>
                );
              })}
            </div>

            {/* أزرار اختيار الأقسام أسفل الصورة */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeVehicle.zones.map((zone) => {
                const isZoneActive = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`flex items-center gap-2.5 text-right px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                      isZoneActive
                        ? "bg-[#2C1E14] text-[#FAF6F0] border-[#2C1E14]"
                        : "bg-[#FAF6F0] text-[#2C1E14] border-[#E6D7C3] hover:border-[#6D1A2B]"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        isZoneActive
                          ? "bg-[#6D1A2B] text-[#FAF6F0]"
                          : "bg-[#F3E8D8] text-[#6D1A2B]"
                      }`}
                    >
                      {zone.shortTag}
                    </span>
                    <span className="truncate">{zone.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* بطاقة شرح القسم المحدد */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-5">
            <div className="border-b border-[#DFCCB4] pb-4 space-y-1">
              <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                القسم رقم {activeZone.shortTag} • {activeVehicle.title}
              </span>
              <h3 className="text-xl font-extrabold text-[#2C1E14] pt-1">
                {activeZone.label}
              </h3>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-[#6D1A2B]">وظيفة القسم ومكوناته</h4>
              <p className="text-sm text-[#2C1E14] leading-relaxed bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-4">
                {activeZone.summary}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-[#6D1A2B]">
                إرشاد القيادة والسلامة
              </h4>
              <p className="text-sm text-[#4A3525] leading-relaxed bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-4">
                {activeZone.drivingTip}
              </p>
            </div>

            <div className="rounded-2xl bg-[#2C1E14] text-[#FAF6F0] p-4 space-y-1 text-xs">
              <span className="font-extrabold text-[#F3D5DB] block">ملاحظة الرخصة والتدريب</span>
              <p className="text-[#E6D5BE] leading-relaxed">{activeVehicle.licenseNote}</p>
            </div>
          </aside>
        </section>

        {/* معرض مقارنة مصور لجميع المركبات الخمس */}
        <section className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#6D1A2B]">
              نظرة مقارنة على أنواع المركبات الخمس
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3525]">
              مقارنة سريعة بين السيارة الخاصة (أفانتي)، التكسي، الباص، الدراجة، والشاحنات من حيث
              طبيعة الاستخدام وأبرز متطلبات التحكم.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {VEHICLES_DATA.map((item) => {
              const current = item.key === activeVehicle.key;
              return (
                <article
                  key={item.key}
                  onClick={() => handleSelectVehicle(item.key)}
                  className={`rounded-2xl overflow-hidden border bg-[#FAF6F0] transition cursor-pointer flex flex-col justify-between ${
                    current
                      ? "border-[#6D1A2B] ring-2 ring-[#6D1A2B]/30"
                      : "border-[#E6D7C3] hover:border-[#6D1A2B]"
                  }`}
                >
                  <div>
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-4 space-y-1.5">
                      <span className="text-[11px] font-extrabold text-[#6D1A2B] block">
                        {item.badge}
                      </span>
                      <h3 className="text-base font-extrabold text-[#2C1E14]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4A3525] leading-relaxed line-clamp-3">
                        {item.purpose}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <span className="inline-block text-xs font-extrabold text-[#6D1A2B]">
                      {current ? "المعروض حالياً ✓" : "عرض مخطط المركبة ←"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}