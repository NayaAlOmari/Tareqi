"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

interface DrivingSchool {
  id: number;
  name: string;
  district: string;
  address: string;
  phone: string;
  workingHours: string;
  rating: number;
  reviewsCount: number;
  gearTypes: ("عادي" | "أوتوماتيك")[];
  hasFemaleInstructors: boolean;
  pricePerSession: string;
  features: string[];
  badge?: string;
}

const DISTRICTS = [
  "الكل",
  "الفرقان",
  "الشهباء",
  "الموكامبو",
  "الحمدانية",
  "الجميلية",
  "سيف الدولة",
];

const GEAR_FILTERS = ["الكل", "عادي", "أوتوماتيك", "مدربات للسيدات"];

const ALEPPO_SCHOOLS: DrivingSchool[] = [
  {
    id: 1,
    name: "مدرسة الشهباء الحديثة لتعليم القيادة",
    district: "الشهباء",
    address : "دوار الغزالي",
    phone: "0944-112-233",
    workingHours: "8:30 صباحاً – 10:00 مساءً",
    rating: 4.9,
    reviewsCount: 142,
    gearTypes: ["عادي", "أوتوماتيك"],
    hasFemaleInstructors: true,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["مضمار تدريب خاص", "سيارات حديثة مكيفة", "مدربات معتمدات للسيدات"],
    badge: "الأعلى تقييماً في حلب",
  },
  {
    id: 2,
    name: "مدرسة الفرقان النموذجية للسواقة",
    district: "الفرقان",
    address: "الفرقان - جانب حديقة الفرقان ",
    phone: "0933-445-566",
    workingHours: "9:00 صباحاً – 8:00 مساءً",
    rating: 4.8,
    reviewsCount: 118,
    gearTypes: ["عادي", "أوتوماتيك"],
    hasFemaleInstructors: true,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["تدريب على الرَكن العمودي والموازي", "اختبارات نظرية تجريبية", "مواعيد مرنة"],
    badge: "الأكثر حجزاً",
  },
  {
    id: 3,
    name: "مدرسة القلعة لتعليم قيادة المركبات",
    district: "الموكامبو",
    address: "الموكامبو - الشارع الرئيسي، بناء الأندلس",
    phone: "0955-778-899",
    workingHours: "8:00 صباحاً – 6:30 مساءً",
    rating: 4.7,
    reviewsCount: 94,
    gearTypes: ["عادي", "أوتوماتيك"],
    hasFemaleInstructors: false,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["تأهيل شامل للفحص العملي", "مدربون بخبرة +12 سنة", "متابعة فردية"],
  },
  {
    id: 4,
    name: "مدرسة الحمدانية المتطورة للقيادة",
    district: "الحمدانية",
    address: "الحمدانية - الحي الثالث ",
    phone: "0966-221-334",
    workingHours: "9:00 صباحاً – 7:30 مساءً",
    rating: 4.8,
    reviewsCount: 105,
    gearTypes: ["عادي", "أوتوماتيك"],
    hasFemaleInstructors: true,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["حصص مكثفة للمبتدئين", "مدربات للسيدات", "تغطية شاملة لقواعد المرور"],
    badge: "موصى بها للمبتدئين",
  },
  {
    id: 5,
    name: "مدرسة الأمان لتعليم السواقة",
    district: "الجميلية",
    address: "الجميلية - ساحة سعد الله الجابري، مقابل البريد",
    phone: "0945-990-112",
    workingHours: "8:30 صباحاً – 6:00 مساءً",
    rating: 4.6,
    reviewsCount: 76,
    gearTypes: ["عادي"],
    hasFemaleInstructors: false,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["موقع مركزي سهل الوصول", "تدريب عملي داخل الازدحام", "أسعار منافسة"],
  },
  {
    id: 6,
    name: "مدرسة النخبة لتعليم القيادة الآمنة",
    district: "سيف الدولة",
    address: "سيف الدولة - قرب دوار سيف الدولة",
    phone: "0936-554-321",
    workingHours: "9:00 صباحاً – 7:00 مساءً",
    rating: 4.7,
    reviewsCount: 88,
    gearTypes: ["عادي", "أوتوماتيك"],
    hasFemaleInstructors: true,
    pricePerSession: "حسب الباقة / حصة 60 دقيقة",
    features: ["سيارات أوتوماتيك وعادي", "مدربات للسيدات", "محاكاة مسار الفحص الرسمي"],
  },
];

export default function AleppoDrivingSchoolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("الكل");
  const [selectedFilter, setSelectedFilter] = useState("الكل");
  const [selectedSchool, setSelectedSchool] = useState<DrivingSchool | null>(null);

  const filteredSchools = useMemo(() => {
    return ALEPPO_SCHOOLS.filter((school) => {
      const matchesDistrict =
        selectedDistrict === "الكل" || school.district === selectedDistrict;

      const matchesFilter =
        selectedFilter === "الكل" ||
        (selectedFilter === "مدربات للسيدات"
          ? school.hasFemaleInstructors
          : school.gearTypes.includes(selectedFilter as "عادي" | "أوتوماتيك"));

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        school.name.toLowerCase().includes(q) ||
        school.district.toLowerCase().includes(q) ||
        school.address.toLowerCase().includes(q);

      return matchesDistrict && matchesFilter && matchesSearch;
    });
  }, [searchQuery, selectedDistrict, selectedFilter]);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* ترويسة الصفحة */}
        <header className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                دليل مدارس السواقة المعتمدة • محافظة حلب
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#6D1A2B] pt-1">
                مدارس السواقة في حلب
              </h1>
              <p className="text-sm sm:text-base text-[#4A3525] max-w-2xl">
                استعرض أفضل مدارس تعليم القيادة في أحياء حلب، قارن أنواع المركبات
                (عادي / أوتوماتيك)، وتواصل أو احجز حصتك التدريبية مباشرة عبر طريقي.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/Tareqi/Price"
                className="px-4 py-2.5 rounded-xl text-sm font-bold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition shadow-sm"
              >
                احجز حصة تدريبية
              </Link>
              <Link
                href="/Tareqi"
                className="px-4 py-2.5 rounded-xl text-sm font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
              >
                العودة للرئيسية
              </Link>
            </div>
          </div>

          {/* شريط البحث والتصفية */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="md:col-span-2">
              <label htmlFor="school-search" className="sr-only">
                ابحث عن مدرسة أو حي في حلب
              </label>
              <input
                id="school-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم المدرسة أو المنطقة (مثال: الفرقان، الشهباء، الحمدانية...)"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] text-sm text-[#2C1E14] placeholder:text-[#7C6552] focus:outline-none focus:border-[#6D1A2B]"
              />
            </div>

            <div>
              <label htmlFor="gear-filter" className="sr-only">
                نوع التدريب
              </label>
              <select
                id="gear-filter"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] text-sm font-semibold text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
              >
                {GEAR_FILTERS.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter === "الكل" ? "جميع أنواع التدريب" : filter}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* أزرار المناطق في حلب */}
          <div className="flex flex-wrap items-center gap-2">
            {DISTRICTS.map((district) => {
              const active = selectedDistrict === district;
              return (
                <button
                  key={district}
                  type="button"
                  onClick={() => setSelectedDistrict(district)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    active
                      ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B] shadow-xs"
                      : "bg-[#FAF6F0] text-[#4A3525] border-[#D7C0A3] hover:border-[#6D1A2B] hover:text-[#6D1A2B]"
                  }`}
                >
                  {district}
                </button>
              );
            })}
          </div>
        </header>

        {/* عداد النتائج */}
        <div className="flex items-center justify-between text-sm text-[#5C3A42]">
          <p>
            عدد المدارس المطابقة:{" "}
            <span className="font-bold text-[#6D1A2B]">
              {filteredSchools.length}
            </span>{" "}
            مدرسة في حلب
          </p>
          {(searchQuery || selectedDistrict !== "الكل" || selectedFilter !== "الكل") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedDistrict("الكل");
                setSelectedFilter("الكل");
              }}
              className="text-xs font-bold text-[#6D1A2B] underline hover:opacity-80 cursor-pointer"
            >
              إعادة ضبط الفلاتر
            </button>
          )}
        </div>

        {/* شبكة بطاقات المدارس */}
        {filteredSchools.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchools.map((school) => (
              <article
                key={school.id}
                className="rounded-2xl bg-[#F3ECE0]/85 border border-[#E2D3BE] p-6 shadow-sm flex flex-col justify-between space-y-5 hover:border-[#6D1A2B]/60 transition"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FAF6F0] text-[#6D1A2B] border border-[#D7C0A3]">
                          حي {school.district}
                        </span>
                        {school.badge && (
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                            {school.badge}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#2C1E14] pt-1">
                        {school.name}
                      </h2>
                    </div>

                    <div className="text-left shrink-0 bg-[#FAF6F0] border border-[#E2D3BE] px-3 py-1.5 rounded-xl">
                      <div className="text-sm font-extrabold text-[#6D1A2B]">
                        ★ {school.rating}
                      </div>
                      <div className="text-[11px] text-[#6E4B53]">
                        ({school.reviewsCount} تقييم)
                      </div>
                    </div>
                  </div>

                  {/* العنوان وساعات العمل */}
                  <div className="space-y-1.5 text-sm text-[#4A3525]">
                    <p>
                      <span className="font-bold text-[#2C1E14]">العنوان: </span>
                      {school.address}
                    </p>
                    <p>
                      <span className="font-bold text-[#2C1E14]">الدوام: </span>
                      {school.workingHours}
                    </p>
                    <p>
                      <span className="font-bold text-[#2C1E14]">الهاتف: </span>
                      <span dir="ltr" className="font-semibold text-[#6D1A2B]">
                        {school.phone}
                      </span>
                    </p>
                  </div>

                  {/* أنواع الغيار والمميزات */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {school.gearTypes.map((gear) => (
                      <span
                        key={gear}
                        className="text-xs font-bold px-3 py-1 rounded-lg bg-[#FAF6F0] text-[#2C1E14] border border-[#D7C0A3]"
                      >
                        غيار {gear}
                      </span>
                    ))}
                    {school.hasFemaleInstructors && (
                      <span className="text-xs font-bold px-3 py-1 rounded-lg bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8]">
                        مدربات للسيدات
                      </span>
                    )}
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {school.features.map((feat) => (
                      <li
                        key={feat}
                        className="text-xs text-[#5C3A42] bg-[#FAF6F0]/80 px-2.5 py-1 rounded-md border border-[#E6D7C3]"
                      >
                        • {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* أزرار التفاعل */}
                <div className="pt-4 border-t border-[#E2D3BE] flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSchool(school)}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
                  >
                    تفاصيل المدرسة
                  </button>

                  <Link
                    href="/Tareqi/Price"
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition shadow-xs"
                  >
                    حجز حصة في هذه المدرسة ←
                  </Link>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-10 text-center space-y-3">
            <h2 className="text-lg font-bold text-[#6D1A2B]">
              لا توجد مدارس مطابقة لخيارات البحث الحالية
            </h2>
            <p className="text-sm text-[#5C3A42]">
              جرّب البحث باسم حي آخر في حلب أو إعادة ضبط الفلاتر لعرض جميع المدارس.
            </p>
          </div>
        )}

        {/* نافذة تفاصيل المدرسة */}
        {selectedSchool && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1E14]/50 backdrop-blur-xs"
            onClick={() => setSelectedSchool(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] p-6 shadow-xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#E6D7C3] pb-3">
                <div>
                  <span className="text-xs font-bold text-[#6D1A2B]">
                    محافظة حلب • حي {selectedSchool.district}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#2C1E14] mt-0.5">
                    {selectedSchool.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSchool(null)}
                  className="px-3 py-1 rounded-lg bg-[#F3ECE0] text-[#2C1E14] font-bold text-sm hover:bg-[#E8D8C4] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2 text-sm text-[#4A3525]">
                <p>
                  <strong className="text-[#2C1E14]">العنوان التفصيلي:</strong>{" "}
                  {selectedSchool.address}
                </p>
                <p>
                  <strong className="text-[#2C1E14]">ساعات العمل:</strong>{" "}
                  {selectedSchool.workingHours}
                </p>
                <p>
                  <strong className="text-[#2C1E14]">رقم التواصل:</strong>{" "}
                  <span dir="ltr" className="font-bold text-[#6D1A2B]">
                    {selectedSchool.phone}
                  </span>
                </p>
                <p>
                  <strong className="text-[#2C1E14]">نظام الحصص:</strong>{" "}
                  {selectedSchool.pricePerSession}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#2C1E14]">
                  المزايا المتوفرة:
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedSchool.features.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#F3ECE0] text-[#6D1A2B] border border-[#E2D3BE]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E6D7C3]">
                <button
                  type="button"
                  onClick={() => setSelectedSchool(null)}
                  className="px-4 py-2 rounded-xl text-sm font-bold border border-[#D7C0A3] text-[#4A3525] hover:bg-[#F3ECE0] cursor-pointer"
                >
                  إغلاق
                </button>
                <Link
                  href="/Tareqi/Price"
                  className="px-5 py-2 rounded-xl text-sm font-bold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
                >
                  انتقل للحجز والباقات
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}