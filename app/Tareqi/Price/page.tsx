"use client";

import React, { useState } from "react";
import Link from "next/link";

const PACKAGES = {
  automatic: [
    {
      name: "حصة تجريبية / منفردة",
      sessions: "حصة واحدة (60 دقيقة)",
      price: "150,000 ل.س",
      badge: "للتقييم وتحديد المستوى",
      featured: false,
      features: [
        "تقييم مستوى القيادة العملي",
        "التعرف على أساسيات التحكم بالمركبة",
        "سيارة حديثة بناقل حركة أوتوماتيك",
        "اختيار الموقع والتوقيت المناسب",
      ],
    },
    {
      name: "الباقة الأساسية المتكاملة",
      sessions: "10 حصص عملية",
      price: "1,350,000 ل.س",
      badge: "الأكثر طلباً",
      featured: true,
      features: [
        "10 حصص تدريبية شاملة (60 دقيقة للحصة)",
        "التدريب على الازدحام والتقاطعات والاصطفاف",
        "مراجعة عملية لإشارات المرور والأولويات",
        "تقرير تقييم دوري لمستوى التقدم",
      ],
    },
    {
      name: "باقة الإتقان والجاهزية",
      sessions: "14 حصة عملية",
      price: "1,800,000 ل.س",
      badge: "للمبتدئين من الصفر",
      featured: false,
      features: [
        "تأسيس كامل من الصفر حتى القيادة المستقلة",
        "محاكاة مسارات الاختبار العملي",
        "مرونة عالية في تعديل مواعيد الحصص",
        "أولوية الحجز مع المدرب المفضل",
      ],
    },
  ],
  manual: [
    {
      name: "حصة تجريبية / منفردة",
      sessions: "حصة واحدة (60 دقيقة)",
      price: "140,000 ل.س",
      badge: "للتقييم وتحديد المستوى",
      featured: false,
      features: [
        "تقييم التحكم بالدبرياج ونقل الغيارات",
        "تحديد عدد الحصص المناسبة لمستواك",
        "سيارة تدريب مجهزة بالكامل",
        "اختيار الموقع والتوقيت المناسب",
      ],
    },
    {
      name: "الباقة الأساسية المتكاملة",
      sessions: "10 حصص عملية",
      price: "1,250,000 ل.س",
      badge: "الأكثر طلباً",
      featured: true,
      features: [
        "إتقان الانطلاق في المرتفعات والزحام",
        "التدريب على الاصطفاف الطولي والعمودي",
        "مراجعة عملية لإشارات المرور والأولويات",
        "تقرير تقييم دوري لمستوى التقدم",
      ],
    },
    {
      name: "باقة الإتقان والجاهزية",
      sessions: "14 حصة عملية",
      price: "1,680,000 ل.س",
      badge: "للمبتدئين من الصفر",
      featured: false,
      features: [
        "تأسيس شامل على ناقل الحركة العادي",
        "محاكاة مسارات الاختبار العملي",
        "مرونة عالية في تعديل مواعيد الحصص",
        "أولوية الحجز مع المدرب المفضل",
      ],
    },
  ],
};

export default function PricesPage() {
  const [transmission, setTransmission] = useState<"automatic" | "manual">("automatic");
  const currentPackages = PACKAGES[transmission];
  const carTypeLabel = transmission === "automatic" ? "سيارة أوتوماتيك" : "سيارة عادي (Manual)";

  return (
    <main dir="rtl" className="max-w-6xl mx-auto px-6 py-10 md:py-14 space-y-10">
      {/* رأس الصفحة */}
      <section className="bg-[#F3E8D8] border border-[#DFCCB4] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-block bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8] text-xs font-extrabold px-3 py-1 rounded-full">
              باقات وأسعار طريقي
            </span>
            <Link
              href="/Tareqi/about"
              className="text-xs font-extrabold text-[#6D1A2B] underline underline-offset-4 hover:text-[#52121F] transition"
            >
              تعرف على مشروع طريقي ←
            </Link>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#2C1E14]">
            اختر الباقة المناسبة لرحلتك التدريبية
          </h1>
          <p className="text-sm text-[#4A3525]">
            أسعار واضحة بدون رسوم مخفية، مع إمكانية اختيار نوع السيارة والمدرب المناسب.
          </p>
        </div>

        {/* محول نوع ناقل الحركة */}
        <div className="flex gap-2 bg-[#FAF6F0] p-1.5 rounded-2xl border border-[#DFCCB4] shrink-0 self-start md:self-center">
          <button
            type="button"
            onClick={() => setTransmission("automatic")}
            className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
              transmission === "automatic"
                ? "bg-[#6D1A2B] text-[#FAF6F0]"
                : "text-[#4A3525] hover:text-[#6D1A2B]"
            }`}
          >
            أوتوماتيك
          </button>
          <button
            type="button"
            onClick={() => setTransmission("manual")}
            className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
              transmission === "manual"
                ? "bg-[#6D1A2B] text-[#FAF6F0]"
                : "text-[#4A3525] hover:text-[#6D1A2B]"
            }`}
          >
            عادي (Manual)
          </button>
        </div>
      </section>

      {/* بطاقات الباقات */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {currentPackages.map((pkg) => {
          const queryParams = new URLSearchParams({
            packageName: pkg.name,
            sessions: pkg.sessions,
            price: pkg.price,
            carType: carTypeLabel,
          }).toString();

          return (
            <div
              key={pkg.name}
              className={`rounded-3xl p-7 flex flex-col justify-between transition ${
                pkg.featured
                  ? "bg-[#2C1E14] text-[#FAF6F0] border-2 border-[#6D1A2B] shadow-xl"
                  : "bg-[#FAF6F0] text-[#2C1E14] border border-[#E6D7C3] shadow-xs"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                      pkg.featured
                        ? "bg-[#6D1A2B] text-[#FAF6F0]"
                        : "bg-[#F3E8D8] text-[#6D1A2B] border border-[#DFCCB4]"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-extrabold">{pkg.name}</h2>
                  <p
                    className={`text-xs font-bold mt-1 ${
                      pkg.featured ? "text-[#E6D5BE]" : "text-[#5D4037]"
                    }`}
                  >
                    {pkg.sessions}
                  </p>
                </div>

                <div className="pt-2 pb-4 border-b border-current/15">
                  <span className="text-3xl font-extrabold">{pkg.price}</span>
                </div>

                <ul className="space-y-2.5 text-sm">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                          pkg.featured ? "bg-[#E6D5BE]" : "bg-[#6D1A2B]"
                        }`}
                      />
                      <span className={pkg.featured ? "text-[#FAF6F0]/90" : "text-[#4A3525]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <Link
                  href={`/Tareqi/StudentProfile?${queryParams}`}
                  className={`block text-center py-3.5 rounded-2xl text-sm font-extrabold transition ${
                    pkg.featured
                      ? "bg-gradient-to-l from-[#6D1A2B] to-[#8C2439] text-[#FAF6F0] hover:opacity-95"
                      : "bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3]"
                  }`}
                >
                  اختيار الباقة والتسجيل
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}