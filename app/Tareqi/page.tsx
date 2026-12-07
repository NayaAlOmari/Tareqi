"use client";

import React from "react";
import Link from "next/link";

const PROJECT_PAGES = [
  {
    href: "/Tareqi/about",
    badge: "01 • التعريف",
    title: "عن مشروع طريقي",
    description:
      "تعرّف على رؤية المنصة، منهج التدريب المعتمد، وكيف نؤهلك للحصول على رخصة القيادة بأمان وثقة.",
    cta: "استكشف المشروع",
  },
  {
    href: "/Tareqi/Price",
    badge: "02 • الباقات",
    title: "الباقات والأسعار",
    description:
      "قارن بين باقات التدريب على السيارات الأوتوماتيك والعادي، واختر الباقة الأنسب لمستواك وميزانيتك.",
    cta: "عرض الأسعار",
  },
  {
    href: "/Tareqi/StudentProfile",
    badge: "03 • ملفك",
    title: "بيانات الطالب",
    description:
      "إدارة ملفك التدريبي الشخصي، نوع السيارة المختارة، المدرب المعتمد، وتفاصيل اشتراكك في مكان واحد.",
    cta: "فتح ملف الطالب",
  },
  {
    href: "/Tareqi/Questions",
    badge: "04 • النظري",
    title: "الأسئلة النظرية (أتمتة)",
    description:
      "تدرّب على 15 سؤالاً نظرياً تفاعلياً مع شرح فوري للإجابات، وتأهّل تلقائياً عند تحقيق 10/15.",
    cta: "ابدأ الاختبار النظري",
  },
  {
    href: "/Tareqi/PracticalExam",
    badge: "05 • العملي",
    title: "حجز الفحص العملي",
    description:
      "احصل على موعد محدد تلقائياً (اليوم، التاريخ، والوقت) وأرفق صورة الهوية لتثبيت امتحانك العملي.",
    cta: "تحديد موعد الفحص",
  },
];

function CarBrandLogo() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.85rem] bg-gradient-to-tr from-[#6D1A2B]/25 via-[#E2D3BE]/75 to-[#6D1A2B]/15 blur-lg"
      />

      <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-[2.5rem] bg-gradient-to-br from-[#7A1E31] via-[#6D1A2B] to-[#460D19] text-[#FAF6F0] shadow-2xl ring-4 ring-[#E2D3BE] border border-[#F3ECE0]/35 flex flex-col items-center justify-center overflow-hidden group">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full border border-[#FAF6F0]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 w-32 h-32 rounded-full border border-[#E2D3BE]/20"
        />

        <svg
          viewBox="0 0 120 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-36 h-32 sm:w-40 sm:h-36 drop-shadow-md transform group-hover:scale-105 transition duration-300"
          aria-label="شعار سيارة منصة طريقي"
        >
          <path
            d="M12 76H108"
            stroke="#E2D3BE"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M28 82H48M56 82H68M76 82H92"
            stroke="#FAF6F0"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M16 42C19 33 25 27 33 24"
            stroke="#E2D3BE"
            strokeOpacity="0.55"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path
            d="M22 57L31.5 34.5C33.4 30.1 37.7 27.3 42.5 27.3H73.5C78.3 27.3 82.6 30.1 84.5 34.5L94 57H99.5C102.5 57 105 59.5 105 62.5V67C105 69.2 103.2 71 101 71H95.5C94.7 64.9 89.5 60.2 83.2 60.2C76.9 60.2 71.7 64.9 70.9 71H49.1C48.3 64.9 43.1 60.2 36.8 60.2C30.5 60.2 25.3 64.9 24.5 71H19C16.8 71 15 69.2 15 67V62.5C15 59.5 17.5 57 20.5 57H22Z"
            fill="#FAF6F0"
          />
          <path
            d="M27 53.5H92"
            stroke="#6D1A2B"
            strokeOpacity="0.25"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M36.5 35.8C37.6 33.3 40 31.7 42.7 31.7H56.5V48.5H31.2L36.5 35.8Z"
            fill="#6D1A2B"
          />
          <path
            d="M61.5 31.7H73.3C76 31.7 78.4 33.3 79.5 35.8L84.8 48.5H61.5V31.7Z"
            fill="#6D1A2B"
          />
          <path
            d="M44 35L40 45.5M68 35L64 45.5"
            stroke="#FAF6F0"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M23.5 47.5L28.5 49.5L26.5 53H21.5L23.5 47.5Z"
            fill="#E2D3BE"
          />
          <path
            d="M96.5 47.5L91.5 49.5L93.5 53H98.5L96.5 47.5Z"
            fill="#8C2439"
          />
          <circle
            cx="36.8"
            cy="71"
            r="8.8"
            fill="#2B151A"
            stroke="#FAF6F0"
            strokeWidth="2.6"
          />
          <circle cx="36.8" cy="71" r="4.2" fill="#E2D3BE" />
          <circle cx="36.8" cy="71" r="1.6" fill="#6D1A2B" />
          <circle
            cx="83.2"
            cy="71"
            r="8.8"
            fill="#2B151A"
            stroke="#FAF6F0"
            strokeWidth="2.6"
          />
          <circle cx="83.2" cy="71" r="4.2" fill="#E2D3BE" />
          <circle cx="83.2" cy="71" r="1.6" fill="#6D1A2B" />
        </svg>

        <span className="text-xs font-extrabold tracking-widest text-[#E2D3BE] mt-1">
          TAREQI • طريقي
        </span>
      </div>
    </div>
  );
}

function OrnamentalDivider({ align = "center" }: { align?: "center" | "start" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 my-2 ${
        align === "start" ? "justify-start" : "justify-center"
      }`}
    >
      {align === "center" && (
        <span className="h-[1.5px] w-16 sm:w-28 bg-gradient-to-l from-[#6D1A2B]/50 to-transparent rounded-full" />
      )}
      <span className="w-2.5 h-2.5 rotate-45 bg-[#6D1A2B] ring-4 ring-[#E2D3BE]" />
      <span className="h-[1.5px] w-24 sm:w-36 bg-gradient-to-r from-[#6D1A2B]/50 to-transparent rounded-full" />
    </div>
  );
}

export default function TareqiHomePage() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2B151A]"
    >
      {/* المحتوى الرئيسي للصفحة */}
      <main className="relative py-10 sm:py-14 px-4 sm:px-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E2D3BE]/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-28 w-96 h-96 rounded-full bg-[#6D1A2B]/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto space-y-16">
          {/* القسم العلوي: العنوان بالعربي والإنجليزي + اللوغو الكبير في الوسط، وتعريف المشروع في الجانب */}
          <section className="relative rounded-[2.25rem] bg-gradient-to-bl from-[#F3ECE0] via-[#F3ECE0] to-[#EFE4D2] border-2 border-[#E2D3BE] p-7 sm:p-12 shadow-md overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[1.85rem] border border-[#6D1A2B]/15"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-7 flex flex-col items-center text-center space-y-4">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full bg-[#FAF6F0] text-[#6D1A2B] border border-[#D7C0A3] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#6D1A2B]" />
                  منصة تعليم القيادة والاختبارات الذكية
                </span>

                <div className="flex flex-wrap items-baseline justify-center gap-3 sm:gap-4 pt-1">
                  <h1 className="text-4xl sm:text-6xl font-extrabold text-[#6D1A2B] tracking-tight">
                    طريقي
                  </h1>
                  <span className="text-2xl sm:text-4xl font-black text-[#2B151A] tracking-wider uppercase">
                    TAREQI
                  </span>
                </div>

                <OrnamentalDivider align="center" />

                <div className="pt-2">
                  <CarBrandLogo />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#FAF6F0]/90 border border-[#DFCCB4] p-6 sm:p-7 shadow-xs flex flex-col items-start text-right space-y-4">
                <span className="inline-block text-xs font-extrabold px-3.5 py-1 rounded-full bg-[#F3ECE0] text-[#6D1A2B] border border-[#E2D3BE]">
                  تعريف المشروع
                </span>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B151A]">
                  رحلتك المنظمة نحو رخصة القيادة
                </h2>

                <OrnamentalDivider align="start" />

                <p className="text-sm sm:text-base text-[#4A262F] leading-relaxed font-medium">
                  «طريقي» (TAREQI) منصة متكاملة لتعليم قيادة المركبات؛ نجمع فيها
                  بين الباقات التدريبية للسيارات الأوتوماتيك والعادي، اختيار
                  المدرب المناسب، اختبارات الأتمتة النظرية، وحجز مواعيد الفحص
                  العملي بسهولة ووضوح.
                </p>

                <div className="w-full pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <Link
                    href="/Tareqi/Questions"
                    className="w-full text-center px-6 py-3.5 rounded-2xl text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#862136] text-[#FAF6F0] hover:from-[#52121F] hover:to-[#6D1A2B] transition shadow-sm"
                  >
                    ابدأ الاختبار النظري الآن
                  </Link>

                  <Link
                    href="/Tareqi/Price"
                    className="w-full text-center px-6 py-3.5 rounded-2xl text-sm font-extrabold bg-[#F3ECE0] text-[#6D1A2B] border border-[#6D1A2B] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
                  >
                    استعرض الباقات والأسعار
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* القسم السفلي: تعريف وربط جميع صفحات المشروع */}
          <section className="space-y-8">
            <div className="text-center space-y-2">
              <span className="inline-block text-xs font-extrabold px-3.5 py-1 rounded-full bg-[#F3ECE0] text-[#6D1A2B] border border-[#E2D3BE]">
                خريطة المنصة
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B151A]">
                أقسام وصفحات منصة طريقي
              </h2>
              <p className="text-sm sm:text-base text-[#5C3A42] max-w-xl mx-auto">
                تعريف شامل بكل صفحة وروابط مباشرة للانتقال بين أقسام المشروع
              </p>
              <OrnamentalDivider align="center" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECT_PAGES.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group relative rounded-3xl bg-[#F3ECE0]/85 border border-[#E2D3BE] p-6 sm:p-7 flex flex-col justify-between overflow-hidden hover:border-[#6D1A2B] hover:bg-[#F3ECE0] hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-[#6D1A2B] via-[#8C2439] to-[#E2D3BE] opacity-70 group-hover:opacity-100 transition"
                  />

                  <div className="space-y-3.5 pt-1">
                    <span className="inline-block text-xs font-extrabold px-3.5 py-1 rounded-full bg-[#FAF6F0] text-[#6D1A2B] border border-[#DECDB6] group-hover:bg-[#6D1A2B] group-hover:text-[#FAF6F0] group-hover:border-[#6D1A2B] transition">
                      {page.badge}
                    </span>

                    <h3 className="text-xl font-extrabold text-[#2B151A] group-hover:text-[#6D1A2B] transition">
                      {page.title}
                    </h3>

                    <p className="text-sm text-[#4A262F] leading-relaxed">
                      {page.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-5 border-t border-[#DECDB6] flex items-center justify-between text-sm font-extrabold text-[#6D1A2B]">
                    <span>{page.cta}</span>
                    <span className="w-7 h-7 rounded-full bg-[#FAF6F0] border border-[#DECDB6] flex items-center justify-center group-hover:bg-[#6D1A2B] group-hover:text-[#FAF6F0] group-hover:-translate-x-1 transition">
                      ←
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#FAF6F0] border border-[#DECDB6] flex items-center justify-center group-hover:bg-[#6D1A2B] group-hover:text-[#FAF6F0] group-hover:-translate-x-1 transition">
                      ←
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}