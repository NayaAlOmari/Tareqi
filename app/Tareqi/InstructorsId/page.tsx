"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

type GenderRole = "أستاذ" | "آنسة";

interface InstructorReview {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

interface CurrentTrainee {
  id: string;
  studentName: string;
  licenseCategory: string;
  completedLessons: number;
  totalLessons: number;
  stageLabel: string;
}

interface InstructorProfileItem {
  id: string;
  name: string;
  role: GenderRole;
  city: "حلب";
  district: string;
  schoolName: string;
  phone: string;
  vehicleModel: string;
  gearOptions: string;
  experienceYears: number;
  bio: string;
  specialty: string;
  trainedStudentsCount: number;
  activeStudentsCount: number;
  passRatePercent: number;
  baseRating: number;
  reviewsCount: number;
  scheduleSummary: string;
  status: "متاح" | "مواعيد محدودة";
  currentTrainees: CurrentTrainee[];
  reviews: InstructorReview[];
}

const INSTRUCTORS_STORAGE_KEY = "tareqi_instructors_aleppo_v1";
const SELECTED_INSTRUCTOR_KEY = "tareqi_selected_instructor_v1";
const PROFILE_STORAGE_KEY = "tareqi_student_profile_v1";

const INSTRUCTOR_PROFILES: InstructorProfileItem[] = [
  {
    id: "inst-aleppo-1",
    name: "أ. سامر الحسن",
    role: "أستاذ",
    city: "حلب",
    district: "الشهباء، الجميلية، وشارع النيل",
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    phone: "0944-312-880",
    vehicleModel: "هيونداي أفانتي (غيار عادي)",
    gearOptions: "غيار عادي",
    experienceYears: 14,
    bio: "مدرب قيادة معتمد في حلب بخبرة 14 عاماً في إعداد المتدربين لاجتياز الفحص العملي بدقة، مع تركيز خاص على الاصطفاف الموازي والخلفي والتعامل الهادئ مع الازدحام في محاور المدينة.",
    specialty: "مناورات الفحص العملي والاصطفاف الدقيق في محاور حلب",
    trainedStudentsCount: 420,
    activeStudentsCount: 14,
    passRatePercent: 94,
    baseRating: 4.9,
    reviewsCount: 38,
    scheduleSummary: "السبت إلى الخميس • 08:30 ص – 04:00 م",
    status: "متاح",
    currentTrainees: [
      {
        id: "tr-1",
        studentName: "أحمد محمود الحلبي",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 8,
        totalLessons: 12,
        stageLabel: "تدريب الاصطفاف والدوارات",
      },
      {
        id: "tr-2",
        studentName: "محمود كنجو",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 11,
        totalLessons: 12,
        stageLabel: "مراجعة نهائية قبل الفحص",
      },
      {
        id: "tr-3",
        studentName: "كريم الصباغ",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 4,
        totalLessons: 12,
        stageLabel: "التحكم بالمقود والغيارات",
      },
    ],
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
    schoolName: "مركز الشهباء لتدريب السيدات والمبتدئين",
    phone: "0933-745-219",
    vehicleModel: "هيونداي أفانتي (أوتوماتيك وعادي)",
    gearOptions: "غيار أوتوماتيك وعادي",
    experienceYears: 8,
    bio: "مدربة قيادة متخصصة بتدريب السيدات والمبتدئين في حلب بأسلوب هادئ وتدريجي يساعد على كسر رهبة الطريق وبناء الثقة الكاملة منذ الحصة الأولى.",
    specialty: "تدريب السيدات والمبتدئين • قيادة هادئة داخل الأحياء",
    trainedStudentsCount: 285,
    activeStudentsCount: 16,
    passRatePercent: 96,
    baseRating: 5.0,
    reviewsCount: 42,
    scheduleSummary: "السبت إلى الخميس • 09:00 ص – 05:00 م",
    status: "متاح",
    currentTrainees: [
      {
        id: "tr-4",
        studentName: "نغم الصباغ",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 9,
        totalLessons: 12,
        stageLabel: "القيادة في الشوارع الرئيسية",
      },
      {
        id: "tr-5",
        studentName: "سارة عطار",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 5,
        totalLessons: 12,
        stageLabel: "الانعطافات وتقدير المسافات",
      },
    ],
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
    schoolName: "أكاديمية حلب لتعليم القيادة",
    phone: "0955-610-402",
    vehicleModel: "كيا سيراتو / هيونداي أفانتي",
    gearOptions: "غيار عادي وأوتوماتيك",
    experienceYears: 11,
    bio: "مدرب معتمد في أحياء الحمدانية وصلاح الدين، يركز على الإقلاع السلس في المنحدرات، احترام أولويات المرور، والتصرف السليم عند الدوارات والتقاطعات.",
    specialty: "التحكم في الازدحام، الدوارات، والمنحدرات",
    trainedStudentsCount: 340,
    activeStudentsCount: 12,
    passRatePercent: 92,
    baseRating: 4.8,
    reviewsCount: 29,
    scheduleSummary: "السبت إلى الخميس • 08:00 ص – 03:30 م",
    status: "متاح",
    currentTrainees: [
      {
        id: "tr-6",
        studentName: "باسل كرزون",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 7,
        totalLessons: 12,
        stageLabel: "المنحدرات والدوارات",
      },
      {
        id: "tr-7",
        studentName: "وائل حموي",
        licenseCategory: "فئة (ج) - نقل متوسط",
        completedLessons: 10,
        totalLessons: 16,
        stageLabel: "مناورات الرجوع للخلف",
      },
    ],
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
    schoolName: "مدرسة النيل لتعليم القيادة",
    phone: "0932-884-190",
    vehicleModel: "هيونداي أفانتي (أوتوماتيك)",
    gearOptions: "غيار أوتوماتيك",
    experienceYears: 7,
    bio: "مدربة متخصصة في تعليم القيادة الأوتوماتيك في السليمانية والعزيزية، مع شرح عملي مبسط لإشارات المرور وقواعد السلامة اليومية.",
    specialty: "كسر رهبة القيادة والانتباه للإشارات والأولويات",
    trainedStudentsCount: 215,
    activeStudentsCount: 11,
    passRatePercent: 95,
    baseRating: 4.9,
    reviewsCount: 25,
    scheduleSummary: "الأحد إلى الخميس • 09:30 ص – 04:30 م",
    status: "متاح",
    currentTrainees: [
      {
        id: "tr-8",
        studentName: "دانا قباقيبي",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 6,
        totalLessons: 12,
        stageLabel: "القيادة داخل التقاطعات",
      },
    ],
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
    schoolName: "مركز حلب المركزي للتدريب العملي",
    phone: "0949-203-775",
    vehicleModel: "هيونداي أفانتي (غيار عادي)",
    gearOptions: "غيار عادي",
    experienceYears: 13,
    bio: "خبرة طويلة في التدريب العملي الميداني وتأسيس السائقين على قواعد القيادة الدفاعية والاصطفاف بين السيارات في الأحياء الحيوية.",
    specialty: "القيادة الدفاعية والاصطفاف الموازي والخلفي",
    trainedStudentsCount: 390,
    activeStudentsCount: 9,
    passRatePercent: 91,
    baseRating: 4.7,
    reviewsCount: 31,
    scheduleSummary: "السبت إلى الأربعاء • 09:00 ص – 03:00 م",
    status: "مواعيد محدودة",
    currentTrainees: [
      {
        id: "tr-9",
        studentName: "وسيم حداد",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 10,
        totalLessons: 12,
        stageLabel: "الاصطفاف الموازي والخلفي",
      },
    ],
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
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    phone: "0938-551-604",
    vehicleModel: "هيونداي أفانتي (أوتوماتيك وعادي)",
    gearOptions: "غيار أوتوماتيك وعادي",
    experienceYears: 6,
    bio: "مدربة قيادة في حلب الجديدة والشهباء، تركز على التدرج المريح في المهارات الأساسية والتعامل الآمن مع الدوارات والمركبات المجاورة.",
    specialty: "أساسيات التحكم بالمقود والدوارات للمبتدئات",
    trainedStudentsCount: 180,
    activeStudentsCount: 13,
    passRatePercent: 94,
    baseRating: 4.8,
    reviewsCount: 20,
    scheduleSummary: "السبت إلى الخميس • 11:00 ص – 05:30 م",
    status: "متاح",
    currentTrainees: [
      {
        id: "tr-10",
        studentName: "رنا خياط",
        licenseCategory: "فئة (ب) - خصوصي",
        completedLessons: 8,
        totalLessons: 12,
        stageLabel: "الدوارات وتغيير المسار",
      },
    ],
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

export default function InstructorProfilePage() {
  const params = useParams();
  const routeId = typeof params?.id === "string" ? params.id : "inst-aleppo-1";

  const [selectedId, setSelectedId] = useState<string>("inst-aleppo-1");
  const [savedReviewsMap, setSavedReviewsMap] = useState<
    Record<string, InstructorReview[]>
  >({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedSelected = localStorage.getItem(SELECTED_INSTRUCTOR_KEY);
      if (savedSelected) {
        setSelectedId(savedSelected);
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    try {
      const rawList = localStorage.getItem(INSTRUCTORS_STORAGE_KEY);
      if (rawList) {
        const parsed = JSON.parse(rawList);
        if (Array.isArray(parsed)) {
          const map: Record<string, InstructorReview[]> = {};
          for (const item of parsed) {
            if (item?.id && Array.isArray(item.reviews)) {
              map[item.id] = item.reviews;
            }
          }
          setSavedReviewsMap(map);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const instructor = useMemo(() => {
    const found =
      INSTRUCTOR_PROFILES.find(
        (item) => item.id === routeId || item.id === `inst-aleppo-${routeId}`
      ) || INSTRUCTOR_PROFILES[0];

    const dynamicReviews = savedReviewsMap[found.id];
    return dynamicReviews ? { ...found, reviews: dynamicReviews } : found;
  }, [routeId, savedReviewsMap]);

  const averageRating = useMemo(() => {
    if (!instructor.reviews || instructor.reviews.length === 0) {
      return instructor.baseRating;
    }
    const extraSum = instructor.reviews.reduce((acc, r) => acc + r.rating, 0);
    const totalCount = instructor.reviewsCount + instructor.reviews.length;
    const weighted =
      (instructor.baseRating * instructor.reviewsCount + extraSum) /
      Math.max(1, totalCount);
    return Number(weighted.toFixed(1));
  }, [instructor]);

  const handleSelectForTraining = () => {
    setSelectedId(instructor.id);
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

    setToast(
      `تم اعتماد ${instructor.role} (${instructor.name}) كمدربك للتدريب العملي في حلب.`
    );
    setTimeout(() => setToast(null), 3200);
  };

  const isChosen = selectedId === instructor.id;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-7">
        {/* شريط التنقل السريع بين بروفايلات الأساتذة والآنسات */}
        <nav
          aria-label="التنقل بين بروفايلات المدربين"
          className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-4 sm:p-5 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#6D1A2B]">
              بروفايلات الأساتذة والآنسات في حلب:
            </span>
            <Link
              href="/Tareqi/Instructors"
              className="text-xs font-extrabold text-[#6D1A2B] hover:underline"
            >
              عرض جميع المدربين والتقييم ←
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {INSTRUCTOR_PROFILES.map((item) => {
              const active = item.id === instructor.id;
              return (
                <Link
                  key={item.id}
                  href={`/Tareqi/Instructors/${item.id}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition ${
                    active
                      ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B]"
                      : "bg-[#FAF6F0] text-[#2C1E14] border-[#D7C0A3] hover:border-[#6D1A2B]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {toast && (
          <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-3 text-xs sm:text-sm font-extrabold">
            {toast}
          </div>
        )}

        {/* بطاقة البروفايل الرئيسية للأستاذ / الآنسة */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#DFCCB4] pb-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#6D1A2B] to-[#2C1E14] text-[#FAF6F0] flex items-center justify-center text-2xl sm:text-3xl font-extrabold shrink-0 shadow-sm">
                {instructor.name.replace(/^(أ\.|آ\.)\s*/, "").charAt(0)}
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold px-3 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                    {instructor.role} • {instructor.city}
                  </span>
                  <span
                    className={`text-xs font-extrabold px-3 py-0.5 rounded-full border ${
                      instructor.status === "متاح"
                        ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                        : "bg-[#FAF6F0] text-[#5D4037] border-[#D7C0A3]"
                    }`}
                  >
                    {instructor.status}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14]">
                  {instructor.name}
                </h1>

                <p className="text-xs sm:text-sm font-bold text-[#5D4037]">
                  {instructor.schoolName} — أحياء التدريب:{" "}
                  <span className="text-[#6D1A2B]">{instructor.district}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <button
                type="button"
                onClick={handleSelectForTraining}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  isChosen
                    ? "bg-[#2C1E14] text-[#FAF6F0]"
                    : "bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95"
                }`}
              >
                {isChosen ? "مختار للتدريب حالياً ✓" : "اختيار للتدريب العملي"}
              </button>

              <Link
                href="/Tareqi/Instructors"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
              >
                إضافة تقييم ★
              </Link>
            </div>
          </div>

          {/* إحصائيات الطلاب والأداء */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">إجمالي الطلاب المتخرجين</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {instructor.trainedStudentsCount} طالب
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">الطلاب المتدربون حالياً</p>
              <p className="text-2xl font-extrabold text-[#2C1E14] mt-1">
                {instructor.activeStudentsCount} طالب
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">نسبة النجاح بالفحص العملي</p>
              <p className="text-2xl font-extrabold text-emerald-800 mt-1">
                {instructor.passRatePercent}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">التقييم العام</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                ★ {averageRating}
              </p>
            </div>
          </div>
        </header>

        {/* تفاصيل المعلومات + طلاب المدرب الحاليين + التقييمات */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* العمود الأيمن: النبذة والمعلومات الفنية */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                نبذة عن {instructor.role} ومعلومات التدريب
              </h2>

              <p className="text-sm text-[#2C1E14] leading-relaxed bg-[#FAF6F0] border border-[#E6D7C3] rounded-2xl p-4">
                {instructor.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5">
                  <span className="text-[#5D4037] block text-xs">سنوات الخبرة</span>
                  <strong className="font-extrabold text-[#2C1E14]">
                    {instructor.experienceYears} سنة في حلب
                  </strong>
                </div>

                <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5">
                  <span className="text-[#5D4037] block text-xs">مركبة التدريب والغيار</span>
                  <strong className="font-extrabold text-[#2C1E14]">
                    {instructor.vehicleModel}
                  </strong>
                </div>

                <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5">
                  <span className="text-[#5D4037] block text-xs">أوقات الدوام</span>
                  <strong className="font-extrabold text-[#2C1E14]">
                    {instructor.scheduleSummary}
                  </strong>
                </div>

                <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5">
                  <span className="text-[#5D4037] block text-xs">رقم التواصل للحجز</span>
                  <strong className="font-extrabold text-[#6D1A2B]">
                    {instructor.phone}
                  </strong>
                </div>
              </div>
            </div>

            {/* الطلاب المسجلون حالياً لدى هذا المدرب */}
            <div className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFCCB4] pb-3">
                <h2 className="text-xl font-extrabold text-[#6D1A2B]">
                  عينة من الطلاب المتدربين حالياً ({instructor.activeStudentsCount} طالب نشط)
                </h2>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#D7C0A3]">
                  إجمالي المتخرجين: {instructor.trainedStudentsCount}
                </span>
              </div>

              <div className="space-y-3">
                {instructor.currentTrainees.map((trainee) => {
                  const pct = Math.round(
                    (trainee.completedLessons / Math.max(1, trainee.totalLessons)) * 100
                  );
                  return (
                    <div
                      key={trainee.id}
                      className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm sm:text-base font-extrabold text-[#2C1E14]">
                            {trainee.studentName}
                          </h3>
                          <p className="text-xs text-[#5D4037]">
                            {trainee.licenseCategory} • {trainee.stageLabel}
                          </p>
                        </div>
                        <span className="text-xs font-extrabold text-[#6D1A2B]">
                          {trainee.completedLessons} / {trainee.totalLessons} حصة ({pct}%)
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-[#F3E8D8] overflow-hidden">
                        <div
                          className="h-full bg-[#6D1A2B] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* العمود الأيسر: آراء الطلاب وتقييماتهم */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#DFCCB4] pb-3">
              <h2 className="text-lg font-extrabold text-[#6D1A2B]">
                تقييمات المتدربين ({instructor.reviewsCount + instructor.reviews.length})
              </h2>
              <span className="text-sm font-extrabold text-[#2C1E14]">
                ★ {averageRating} / 5
              </span>
            </div>

            <div className="space-y-3">
              {instructor.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#2C1E14]">
                      {rev.studentName}
                    </span>
                    <span className="font-extrabold text-[#6D1A2B]">
                      {"★".repeat(rev.rating)} ({rev.date})
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3525] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/Tareqi/Instructors"
              className="block text-center w-full py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#2C1E14] text-[#FAF6F0] hover:opacity-95 transition"
            >
              إضافة تقييم جديد أو مقارنة المدربين
            </Link>
          </aside>
        </section>
      </div>
    </main>
  );
}