"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type GenderRole = "أستاذ" | "آنسة";

interface InstructorReview {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

interface InstructorItem {
  id: string;
  name: string;
  role: GenderRole;
  city: "حلب";
  district: string;
  areaGroup: string;
  schoolName: string;
  specialty: string;
  gearOptions: string;
  experienceYears: number;
  baseRating: number;
  reviewsCount: number;
  hourlyNote: string;
  status: "متاح" | "مواعيد محدودة";
  reviews: InstructorReview[];
}

const INSTRUCTORS_STORAGE_KEY = "tareqi_instructors_aleppo_v1";
const SELECTED_INSTRUCTOR_KEY = "tareqi_selected_instructor_v1";
const PROFILE_STORAGE_KEY = "tareqi_student_profile_v1";

const INITIAL_INSTRUCTORS: InstructorItem[] = [
  {
    id: "inst-aleppo-1",
    name: "أ. سامر الحسن",
    role: "أستاذ",
    city: "حلب",
    district: "الشهباء، الجميلية، وشارع النيل",
    areaGroup: "الشهباء والجميلية",
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    specialty: "مناورات الفحص العملي والاصطفاف الدقيق في محاور حلب",
    gearOptions: "غيار عادي",
    experienceYears: 14,
    baseRating: 4.9,
    reviewsCount: 38,
    hourlyNote: "تدريب مكثف قبل الفحص العملي",
    status: "متاح",
    reviews: [
      {
        id: "rev-301",
        studentName: "أحمد الحلبي",
        rating: 5,
        comment: "خبرة كبيرة في تفاصيل الفحص العملي وتقدير المسافات في شوارع حلب.",
        date: "2026-11-18",
      },
      {
        id: "rev-302",
        studentName: "محمود كنجو",
        rating: 5,
        comment: "شرح واضح والتزام كامل بمواعيد الحصص في الشهباء.",
        date: "2026-11-27",
      },
    ],
  },
  {
    id: "inst-aleppo-2",
    name: "آ. هبة الحلبي",
    role: "آنسة",
    city: "حلب",
    district: "الفرقان، الموكامبو، وحلب الجديدة",
    areaGroup: "الفرقان وحلب الجديدة",
    schoolName: "مركز الشهباء لتدريب السيدات والمبتدئين",
    specialty: "تدريب السيدات والمبتدئين • قيادة هادئة داخل الأحياء",
    gearOptions: "غيار أوتوماتيك وعادي",
    experienceYears: 8,
    baseRating: 5.0,
    reviewsCount: 42,
    hourlyNote: "نقطة انطلاق مرنة من الفرقان وحلب الجديدة",
    status: "متاح",
    reviews: [
      {
        id: "rev-701",
        studentName: "نغم الصباغ",
        rating: 5,
        comment: "شرح مبسط وصبر كبير أثناء التدريب في شوارع الفرقان وحلب الجديدة.",
        date: "2026-12-02",
      },
    ],
  },
  {
    id: "inst-aleppo-3",
    name: "أ. طارق العلي",
    role: "أستاذ",
    city: "حلب",
    district: "الحمدانية، صلاح الدين، والأعظمية",
    areaGroup: "الحمدانية وصلاح الدين",
    schoolName: "أكاديمية حلب لتعليم القيادة",
    specialty: "التحكم في الازدحام، الدوارات، والمنحدرات",
    gearOptions: "غيار عادي وأوتوماتيك",
    experienceYears: 11,
    baseRating: 4.8,
    reviewsCount: 29,
    hourlyNote: "مواعيد صباحية وبعد الظهر في الحمدانية",
    status: "متاح",
    reviews: [
      {
        id: "rev-801",
        studentName: "باسل كرزون",
        rating: 5,
        comment: "ممتاز في تعليم الانطلاق في المنحدرات والتعامل مع الازدحام.",
        date: "2026-12-04",
      },
    ],
  },
  {
    id: "inst-aleppo-4",
    name: "آ. ريم العقاد",
    role: "آنسة",
    city: "حلب",
    district: "السليمانية، العزيزية، والميدان",
    areaGroup: "السليمانية والعزيزية",
    schoolName: "مدرسة النيل لتعليم القيادة",
    specialty: "كسر رهبة القيادة والانتباه للإشارات والأولويات",
    gearOptions: "غيار أوتوماتيك",
    experienceYears: 7,
    baseRating: 4.9,
    reviewsCount: 25,
    hourlyNote: "حصص صباحية وظهيرة للسيدات",
    status: "متاح",
    reviews: [
      {
        id: "rev-901",
        studentName: "دانا قباقيبي",
        rating: 5,
        comment: "أسلوب مريح ومشجع جداً للمبتدئات من أول حصة.",
        date: "2026-11-30",
      },
    ],
  },
  {
    id: "inst-aleppo-5",
    name: "أ. عبد الرحمن البيك",
    role: "أستاذ",
    city: "حلب",
    district: "السريان، المحافظة، والسبيل",
    areaGroup: "السريان والمحافظة",
    schoolName: "مركز حلب المركزي للتدريب العملي",
    specialty: "القيادة الدفاعية والاصطفاف الموازي والخلفي",
    gearOptions: "غيار عادي",
    experienceYears: 13,
    baseRating: 4.7,
    reviewsCount: 31,
    hourlyNote: "متاح أيام الأسبوع",
    status: "مواعيد محدودة",
    reviews: [
      {
        id: "rev-902",
        studentName: "وسيم حداد",
        rating: 5,
        comment: "تركيز عالٍ على قواعد السلامة والاصطفاف الصحيح.",
        date: "2026-11-22",
      },
    ],
  },
  {
    id: "inst-aleppo-6",
    name: "آ. لينا صباغ",
    role: "آنسة",
    city: "حلب",
    district: "حلب الجديدة، الشهباء، والموكامبو",
    areaGroup: "الفرقان وحلب الجديدة",
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    specialty: "أساسيات التحكم بالمقود والدوارات للمبتدئات",
    gearOptions: "غيار أوتوماتيك وعادي",
    experienceYears: 6,
    baseRating: 4.8,
    reviewsCount: 20,
    hourlyNote: "مواعيد مرنة بعد الظهر",
    status: "متاح",
    reviews: [
      {
        id: "rev-903",
        studentName: "رنا خياط",
        rating: 5,
        comment: "شرح هادئ وخطوات تدريجية واضحة.",
        date: "2026-12-03",
      },
    ],
  },
];

function computeAverageRating(item: InstructorItem): number {
  if (!item.reviews || item.reviews.length === 0) {
    return item.baseRating;
  }
  const sumExtra = item.reviews.reduce((acc, r) => acc + r.rating, 0);
  const totalCount = item.reviewsCount + item.reviews.length;
  const weighted =
    (item.baseRating * item.reviewsCount + sumExtra) / Math.max(1, totalCount);
  return Number(weighted.toFixed(1));
}

export default function InstructorsSelectionAndRatingPage() {
  const [instructors, setInstructors] =
    useState<InstructorItem[]>(INITIAL_INSTRUCTORS);
  const [roleFilter, setRoleFilter] = useState<"الكل" | GenderRole>("الكل");
  const [areaFilter, setAreaFilter] = useState<string>("الكل");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"rating" | "experience">("rating");

  const [selectedInstructorId, setSelectedInstructorId] =
    useState<string>("inst-aleppo-1");
  const [ratingTargetId, setRatingTargetId] = useState<string>("inst-aleppo-1");

  // نموذج إضافة تقييم جديد
  const [reviewerName, setReviewerName] = useState<string>("");
  const [stars, setStars] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    try {
      const savedList = localStorage.getItem(INSTRUCTORS_STORAGE_KEY);
      if (savedList) {
        const parsed = JSON.parse(savedList);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setInstructors(parsed);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    try {
      const savedSelected = localStorage.getItem(SELECTED_INSTRUCTOR_KEY);
      if (savedSelected) {
        setSelectedInstructorId(savedSelected);
        setRatingTargetId(savedSelected);
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const aleppoAreas = useMemo(() => {
    const unique = Array.from(new Set(instructors.map((i) => i.areaGroup)));
    return ["الكل", ...unique];
  }, [instructors]);

  const filteredInstructors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = instructors.filter((item) => {
      const matchesRole = roleFilter === "الكل" || item.role === roleFilter;
      const matchesArea =
        areaFilter === "الكل" || item.areaGroup === areaFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.specialty.toLowerCase().includes(q) ||
        item.schoolName.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q);
      return matchesRole && matchesArea && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "experience") {
        return b.experienceYears - a.experienceYears;
      }
      return computeAverageRating(b) - computeAverageRating(a);
    });
  }, [instructors, roleFilter, areaFilter, searchQuery, sortBy]);

  const selectedInstructor = useMemo(
    () =>
      instructors.find((i) => i.id === selectedInstructorId) || instructors[0],
    [instructors, selectedInstructorId]
  );

  const ratingTarget = useMemo(
    () => instructors.find((i) => i.id === ratingTargetId) || instructors[0],
    [instructors, ratingTargetId]
  );

  const handleChooseInstructor = (instructor: InstructorItem) => {
    setSelectedInstructorId(instructor.id);
    setRatingTargetId(instructor.id);

    try {
      localStorage.setItem(SELECTED_INSTRUCTOR_KEY, instructor.id);

      const rawProfile = localStorage.getItem(PROFILE_STORAGE_KEY);
      const currentProfile = rawProfile ? JSON.parse(rawProfile) : {};
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({
          ...currentProfile,
          instructorName: instructor.name,
          schoolName: instructor.schoolName,
          district: `${instructor.district} - حلب`,
        })
      );
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    triggerToast(
      `تم اختيار ${instructor.role} (${instructor.name}) في حلب وتحديث ملف التدريب.`
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !ratingTarget) return;

    const newReview: InstructorReview = {
      id: `rev-${Date.now()}`,
      studentName: reviewerName.trim() || "متدرب من حلب",
      rating: stars,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    };

    const updated = instructors.map((item) => {
      if (item.id !== ratingTarget.id) return item;
      return {
        ...item,
        reviews: [newReview, ...item.reviews],
      };
    });

    setInstructors(updated);
    try {
      localStorage.setItem(INSTRUCTORS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    setReviewerName("");
    setComment("");
    setStars(5);
    triggerToast(`تم إرسال تقييمك بنجاح لـ ${ratingTarget.name}.`);
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* الترويسة والفلاتر */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                مدربو ومدربات حلب • منصة طريقي
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                اختيار الأساتذة والآنسات في حلب وتقييم الأداء التدريبي
              </h1>
              <p className="text-sm text-[#4A3525] leading-relaxed">
                جميع الأساتذة والآنسات المعتمدين للتدريب العملي في أحياء مدينة حلب (الشهباء،
                الفرقان، الحمدانية، السليمانية، السريان وحلب الجديدة) مع إمكانية استعراض
                البروفايل والتقييم المباشر.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <Link
                href="/Tareqi/StudentProfile"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
              >
                بيانات الطالب
              </Link>
              <Link
                href="/Tareqi/PracticalAttendance"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                سجل الحضور ←
              </Link>
            </div>
          </div>

          {toast && (
            <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-2.5 text-xs sm:text-sm font-extrabold">
              {toast}
            </div>
          )}

          {/* المدرب المختار حالياً */}
          {selectedInstructor && (
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[11px] font-extrabold text-[#6D1A2B]">
                  المدرب / المدربة المختارة حالياً للتدريب في حلب
                </span>
                <p className="text-sm sm:text-base font-extrabold text-[#2C1E14]">
                  {selectedInstructor.name} ({selectedInstructor.role}) —{" "}
                  <span className="text-[#5D4037] font-bold">
                    {selectedInstructor.schoolName} • حلب ({selectedInstructor.district})
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                <Link
                  href={`/Tareqi/Instructors/${selectedInstructor.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
                >
                  فتح البروفايل
                </Link>
                <button
                  type="button"
                  onClick={() => setRatingTargetId(selectedInstructor.id)}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#F3E8D8] border border-[#6D1A2B] text-[#6D1A2B] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
                >
                  تقييم هذا المدرب ★
                </button>
              </div>
            </div>
          )}

          {/* أدوات البحث والفلترة داخل حلب */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            {/* فلتر الفئة: الكل / أستاذ / آنسة */}
            <div className="md:col-span-4 flex rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] p-1">
              {(["الكل", "أستاذ", "آنسة"] as const).map((role) => {
                const active = roleFilter === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleFilter(role)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      active
                        ? "bg-[#6D1A2B] text-[#FAF6F0]"
                        : "text-[#4A3525] hover:text-[#6D1A2B]"
                    }`}
                  >
                    {role === "الكل"
                      ? "الكل"
                      : role === "أستاذ"
                      ? "الأساتذة"
                      : "الآنسات"}
                  </button>
                );
              })}
            </div>

            {/* بحث بالحي أو الاسم أو المدرسة */}
            <div className="md:col-span-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالحي في حلب (الفرقان، الشهباء، الحمدانية...) أو الاسم..."
                className="w-full rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#6D1A2B]"
              />
            </div>

            {/* أحياء حلب */}
            <div className="md:col-span-2">
              <select
                aria-label="تصفية حسب أحياء حلب"
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                className="w-full rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] px-3 py-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
              >
                {aleppoAreas.map((area) => (
                  <option key={area} value={area}>
                    {area === "الكل" ? "كل أحياء حلب" : area}
                  </option>
                ))}
              </select>
            </div>

            {/* الفرز */}
            <div className="md:col-span-2">
              <select
                aria-label="ترتيب النتائج"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "rating" | "experience")
                }
                className="w-full rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] px-3 py-2.5 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
              >
                <option value="rating">الأعلى تقييماً</option>
                <option value="experience">الأكثر خبرة</option>
              </select>
            </div>
          </div>
        </header>

        {/* قائمة الأساتذة والآنسات في حلب + لوحة التقييم والآراء */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* بطاقات المدربين والمدربات */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#6D1A2B]">
                مدربو ومدربات حلب ({filteredInstructors.length})
              </h2>
            </div>

            {filteredInstructors.length === 0 ? (
              <div className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-8 text-center space-y-2">
                <p className="text-base font-extrabold text-[#2C1E14]">
                  لا توجد نتائج مطابقة للبحث الحالي في حلب
                </p>
                <p className="text-xs text-[#5D4037]">
                  جرّب تغيير الفئة أو الحي أو مسح عبارة البحث.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredInstructors.map((inst) => {
                  const avg = computeAverageRating(inst);
                  const isChosen = inst.id === selectedInstructorId;
                  const isRatingSelected = inst.id === ratingTargetId;

                  return (
                    <article
                      key={inst.id}
                      className={`rounded-3xl bg-[#F3E8D8] border p-5 shadow-xs flex flex-col justify-between space-y-4 transition ${
                        isChosen
                          ? "border-[#6D1A2B] ring-2 ring-[#6D1A2B]/25"
                          : isRatingSelected
                          ? "border-[#2C1E14]"
                          : "border-[#DFCCB4]"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                                {inst.role}
                              </span>
                              <span
                                className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                                  inst.status === "متاح"
                                    ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                                    : "bg-[#FAF6F0] text-[#5D4037] border-[#D7C0A3]"
                                }`}
                              >
                                {inst.status}
                              </span>
                            </div>
                            <h3 className="text-lg font-extrabold text-[#2C1E14] mt-1.5">
                              <Link
                                href={`/Tareqi/Instructors/${inst.id}`}
                                className="hover:text-[#6D1A2B] transition"
                              >
                                {inst.name}
                              </Link>
                            </h3>
                            <p className="text-xs font-bold text-[#6D1A2B] mt-0.5">
                              حلب — {inst.district}
                            </p>
                            <p className="text-[11px] font-bold text-[#5D4037]">
                              {inst.schoolName}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] px-3 py-1.5 text-center shrink-0">
                            <span className="block text-sm font-extrabold text-[#6D1A2B]">
                              ★ {avg}
                            </span>
                            <span className="block text-[10px] text-[#5D4037]">
                              ({inst.reviewsCount + inst.reviews.length} تقييم)
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-[#2C1E14] bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-3 leading-relaxed">
                          {inst.specialty}
                        </p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="rounded-xl bg-[#FAF6F0] border border-[#E6D7C3] px-3 py-2">
                            <span className="text-[#5D4037] block text-[11px]">الخبرة</span>
                            <strong className="font-extrabold">
                              {inst.experienceYears} سنوات
                            </strong>
                          </div>
                          <div className="rounded-xl bg-[#FAF6F0] border border-[#E6D7C3] px-3 py-2">
                            <span className="text-[#5D4037] block text-[11px]">الغيار</span>
                            <strong className="font-extrabold">{inst.gearOptions}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleChooseInstructor(inst)}
                          className={`flex-1 min-w-[115px] py-2.5 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                            isChosen
                              ? "bg-[#2C1E14] text-[#FAF6F0]"
                              : "bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95"
                          }`}
                        >
                          {isChosen ? "مختار للتدريب ✓" : "اختيار للتدريب"}
                        </button>

                        <Link
                          href={`/Tareqi/Instructors/${inst.id}`}
                          className="py-2.5 px-3 rounded-xl text-xs font-extrabold bg-[#FAF6F0] text-[#6D1A2B] border border-[#6D1A2B]/40 hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
                        >
                          البروفايل
                        </Link>

                        <button
                          type="button"
                          onClick={() => setRatingTargetId(inst.id)}
                          className="py-2.5 px-3 rounded-xl text-xs font-extrabold bg-[#FAF6F0] text-[#2C1E14] border border-[#D7C0A3] hover:border-[#6D1A2B] transition cursor-pointer"
                        >
                          التقييمات ({inst.reviews.length})
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* لوحة إضافة تقييم واستعراض آراء المتدربين */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-6">
            {ratingTarget && (
              <>
                <div className="border-b border-[#DFCCB4] pb-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                      تقييم {ratingTarget.role} • حلب
                    </span>
                    <Link
                      href={`/Tareqi/Instructors/${ratingTarget.id}`}
                      className="text-xs font-extrabold text-[#6D1A2B] hover:underline"
                    >
                      عرض بروفايل {ratingTarget.name} ←
                    </Link>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#2C1E14] pt-1">
                    {ratingTarget.name}
                  </h2>
                  <p className="text-xs text-[#5D4037]">
                    {ratingTarget.schoolName} ({ratingTarget.district}) • متوسط التقييم:{" "}
                    <strong className="text-[#6D1A2B]">
                      ★ {computeAverageRating(ratingTarget)}
                    </strong>
                  </p>
                </div>

                {/* نموذج إضافة تقييم */}
                <form onSubmit={handleAddReview} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      اختر المدرب / المدربة للتقييم
                    </label>
                    <select
                      value={ratingTargetId}
                      onChange={(e) => setRatingTargetId(e.target.value)}
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-xs sm:text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
                    >
                      {instructors.map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.name} ({i.role} - {i.district})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      اسمك (اختياري)
                    </label>
                    <input
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="مثال: رنا الحلبي"
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#6D1A2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      التقييم بالنجوم ({stars} من 5)
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setStars(num)}
                          className={`w-10 h-10 rounded-xl font-extrabold text-sm border transition cursor-pointer ${
                            stars >= num
                              ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B]"
                              : "bg-[#FAF6F0] text-[#4A3525] border-[#D7C0A3]"
                          }`}
                        >
                          ★{num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      رأيك وملاحظاتك حول التدريب *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="اكتب تجربتك في الشرح، الالتزام بالمواعيد، أو أسلوب التدريب في حلب..."
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] p-3 text-xs sm:text-sm focus:outline-none focus:border-[#6D1A2B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition cursor-pointer"
                  >
                    نشر التقييم
                  </button>
                </form>

                {/* قائمة التقييمات السابقة */}
                <div className="space-y-2.5 pt-2 border-t border-[#DFCCB4]">
                  <h3 className="text-sm font-extrabold text-[#6D1A2B]">
                    آراء المتدربين ({ratingTarget.reviews.length})
                  </h3>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto pl-1">
                    {ratingTarget.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-extrabold text-[#2C1E14]">
                            {rev.studentName}
                          </span>
                          <span className="font-extrabold text-[#6D1A2B]">
                            {"★".repeat(rev.rating)} ({rev.date})
                          </span>
                        </div>
                        <p className="text-xs text-[#4A3525] leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}