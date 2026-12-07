"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type MedicalCheckStatus = "بانتظار الفحص" | "لائق" | "يحتاج متابعة";

interface MedicalCheckItem {
  id: string;
  title: string;
  category: string;
  status: MedicalCheckStatus;
  doctorNote?: string;
}

interface MedicalAppointmentInfo {
  applicantName: string;
  nationalId: string;
  phone: string;
  licenseCategory: string;
  clinicName: string;
  appointmentDate: string;
  appointmentTime: string;
  wearsGlassesOrLens: boolean;
}

interface StudentProfileRecord {
  fullName: string;
  studentId: string;
  nationalId: string;
  phone: string;
  district: string;
  schoolName: string;
  instructorName: string;
  licenseType: string;
  gearType: "عادي" | "أوتوماتيك";
  completedLessons: number;
  totalLessons: number;
  attendanceRate: number;
  nextLesson: string;
  medicalSummaryStatus: MedicalCheckStatus;
  medicalNote: string;
}

const PROFILE_STORAGE_KEY = "tareqi_student_profile_v1";
const MEDICAL_STORAGE_KEY = "tareqi_medical_exam_v1";

const DEFAULT_STUDENT_PROFILE: StudentProfileRecord = {
  fullName: "أحمد محمود الحلبي",
  studentId: "STD-2026-101",
  nationalId: "0201-0098412",
  phone: "0944-582-910",
  district: "الشهباء - حلب",
  schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
  instructorName: "أ. سامر الحسن",
  licenseType: "فئة (ب) - خصوصي",
  gearType: "عادي",
  completedLessons: 8,
  totalLessons: 12,
  attendanceRate: 85,
  nextLesson: "2026-12-09 • 10:00 ص",
  medicalSummaryStatus: "بانتظار الفحص",
  medicalNote: "متابعة فحص النظر واللياقة قبل الفحص النهائي.",
};

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<StudentProfileRecord>(DEFAULT_STUDENT_PROFILE);
  const [medicalChecks, setMedicalChecks] = useState<MedicalCheckItem[]>([]);
  const [medicalAppointment, setMedicalAppointment] =
    useState<MedicalAppointmentInfo | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (savedProfile) {
        setProfile({ ...DEFAULT_STUDENT_PROFILE, ...JSON.parse(savedProfile) });
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    try {
      const savedMedical = localStorage.getItem(MEDICAL_STORAGE_KEY);
      if (savedMedical) {
        const parsed = JSON.parse(savedMedical);
        if (Array.isArray(parsed.checks)) {
          setMedicalChecks(parsed.checks);
        }
        if (parsed.appointment) {
          setMedicalAppointment(parsed.appointment);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const saveProfile = (next: StudentProfileRecord) => {
    setProfile(next);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    saveProfile(profile);
    setIsEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const medicalStats = useMemo(() => {
    if (medicalChecks.length > 0) {
      const total = medicalChecks.length;
      const fitCount = medicalChecks.filter((c) => c.status === "لائق").length;
      const followUpCount = medicalChecks.filter(
        (c) => c.status === "يحتاج متابعة"
      ).length;
      const pendingCount = medicalChecks.filter(
        (c) => c.status === "بانتظار الفحص"
      ).length;
      const readinessPercent = Math.round((fitCount / total) * 100);

      let statusLabel: MedicalCheckStatus = "بانتظار الفحص";
      let statusDescription = "بانتظار استكمال فحوصات النظر والسمع واللياقة العامة.";

      if (fitCount === total) {
        statusLabel = "لائق";
        statusDescription = "جميع بنود الفحص الطبي مكتملة والنتيجة لائقة للقيادة.";
      } else if (followUpCount > 0) {
        statusLabel = "يحتاج متابعة";
        statusDescription = `يوجد ${followUpCount} بند طبي بحاجة إلى متابعة أو تصحيح نظر.`;
      } else if (fitCount > 0) {
        statusDescription = `تم اعتماد ${fitCount} من أصل ${total} بنود طبية حتى الآن.`;
      }

      return {
        total,
        fitCount,
        followUpCount,
        pendingCount,
        readinessPercent,
        statusLabel,
        statusDescription,
      };
    }

    const fallbackPercent =
      profile.medicalSummaryStatus === "لائق"
        ? 100
        : profile.medicalSummaryStatus === "يحتاج متابعة"
        ? 50
        : 0;

    return {
      total: 5,
      fitCount: profile.medicalSummaryStatus === "لائق" ? 5 : 0,
      followUpCount: profile.medicalSummaryStatus === "يحتاج متابعة" ? 1 : 0,
      pendingCount: profile.medicalSummaryStatus === "بانتظار الفحص" ? 5 : 0,
      readinessPercent: fallbackPercent,
      statusLabel: profile.medicalSummaryStatus,
      statusDescription: profile.medicalNote,
    };
  }, [medicalChecks, profile]);

  const progressPercent = useMemo(() => {
    if (!profile.totalLessons) return 0;
    return Math.min(100, Math.round((profile.completedLessons / profile.totalLessons) * 100));
  }, [profile.completedLessons, profile.totalLessons]);

  const getMedicalBadge = (status: MedicalCheckStatus) => {
    if (status === "لائق") {
      return "bg-emerald-100 text-emerald-900 border border-emerald-300";
    }
    if (status === "يحتاج متابعة") {
      return "bg-rose-100 text-rose-900 border border-rose-300";
    }
    return "bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8]";
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-7">
        {/* رأس البروفايل */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                  ملف المتدرب • منصة طريقي
                </span>
                <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-[#FAF6F0] text-[#4A3525] border border-[#D7C0A3]">
                  {profile.studentId}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                {profile.fullName}
              </h1>
              <p className="text-sm text-[#4A3525]">
                {profile.schoolName} ({profile.district}) • المدرب:{" "}
                <strong className="text-[#6D1A2B]">{profile.instructorName}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
              >
                {isEditing ? "إلغاء التعديل" : "تعديل البيانات"}
              </button>
              <Link
                href="/Tareqi/PracticalAttendance"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                سجل الحضور والغياب
              </Link>
            </div>
          </div>

          {savedToast && (
            <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-2.5 text-xs font-extrabold">
              تم حفظ بيانات الطالب بنجاح.
            </div>
          )}

          {/* بطاقات الإحصائيات السريعة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">إنجاز الحصص العملية</p>
              <p className="text-xl font-extrabold text-[#6D1A2B] mt-1">
                {profile.completedLessons} / {profile.totalLessons} ({progressPercent}%)
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">نسبة الانضباط والحضور</p>
              <p className="text-xl font-extrabold text-emerald-800 mt-1">
                {profile.attendanceRate}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">حالة الفحص الطبي</p>
              <p className="text-lg font-extrabold text-[#6D1A2B] mt-1">
                {medicalStats.statusLabel} ({medicalStats.readinessPercent}%)
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">الحصة العملية القادمة</p>
              <p className="text-sm font-extrabold text-[#2C1E14] mt-1">
                {profile.nextLesson}
              </p>
            </div>
          </div>
        </header>

        {/* نموذج تعديل بيانات الطالب */}
        {isEditing && (
          <form
            onSubmit={handleSaveForm}
            className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-2.5">
              تعديل بيانات الطالب الأساسية
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">رقم الهاتف</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm text-right focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">المدرب المسؤول</label>
                <input
                  type="text"
                  value={profile.instructorName}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, instructorName: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">فئة الشهادة</label>
                <input
                  type="text"
                  value={profile.licenseType}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, licenseType: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">نوع المركبة</label>
                <select
                  value={profile.gearType}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      gearType: e.target.value as "عادي" | "أوتوماتيك",
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
                >
                  <option value="عادي">عادي</option>
                  <option value="أوتوماتيك">أوتوماتيك</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">الموعد القادم</label>
                <input
                  type="text"
                  value={profile.nextLesson}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, nextLesson: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer"
              >
                حفظ التعديلات
              </button>
            </div>
          </form>
        )}

        {/* شبكة التفاصيل: بيانات التدريب + ملخص حالة الفحص الطبي */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
          {/* بيانات الطالب والتدريب */}
          <section className="lg:col-span-2 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-5">
            <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
              معلومات ملف التدريب
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-1">
                <span className="text-xs text-[#5D4037]">الرقم الوطني / الهوية</span>
                <p className="font-extrabold text-[#2C1E14]">{profile.nationalId}</p>
              </div>

              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-1">
                <span className="text-xs text-[#5D4037]">رقم الهاتف</span>
                <p className="font-extrabold text-[#6D1A2B]" dir="ltr">
                  {profile.phone}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-1">
                <span className="text-xs text-[#5D4037]">الفئة ونوع الغيار</span>
                <p className="font-extrabold text-[#2C1E14]">
                  {profile.licenseType} • غيار {profile.gearType}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-1">
                <span className="text-xs text-[#5D4037]">المدرسة والمنطقة</span>
                <p className="font-extrabold text-[#2C1E14]">
                  {profile.schoolName} — {profile.district}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>تقدم البرنامج العملي</span>
                <span className="text-[#6D1A2B]">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#E6D7C3] overflow-hidden">
                <div
                  className="h-full bg-[#6D1A2B] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </section>

          {/* ملخص حالة الفحص الطبي */}
          <aside className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-[#DFCCB4] pb-3.5">
              <div>
                <h2 className="text-lg font-extrabold text-[#6D1A2B]">
                  ملخص حالة الفحص الطبي
                </h2>
                <p className="text-xs text-[#4A3525] mt-0.5">
                  جاهزية النظر والسمع واللياقة للقيادة
                </p>
              </div>
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full shrink-0 ${getMedicalBadge(
                  medicalStats.statusLabel
                )}`}
              >
                {medicalStats.statusLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>نسبة الجاهزية الطبية</span>
                <span className="text-[#6D1A2B]">{medicalStats.readinessPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#E6D7C3] overflow-hidden">
                <div
                  className="h-full bg-[#6D1A2B] transition-all duration-300"
                  style={{ width: `${medicalStats.readinessPercent}%` }}
                />
              </div>
              <p className="text-xs text-[#4A3525] leading-relaxed pt-1">
                {medicalStats.statusDescription}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-[#FAF6F0] border border-[#E6D7C3] p-2.5">
                <span className="block text-[#5D4037]">لائق</span>
                <strong className="text-sm font-extrabold text-emerald-800">
                  {medicalStats.fitCount}
                </strong>
              </div>
              <div className="rounded-xl bg-[#FAF6F0] border border-[#E6D7C3] p-2.5">
                <span className="block text-[#5D4037]">متابعة</span>
                <strong className="text-sm font-extrabold text-rose-800">
                  {medicalStats.followUpCount}
                </strong>
              </div>
              <div className="rounded-xl bg-[#FAF6F0] border border-[#E6D7C3] p-2.5">
                <span className="block text-[#5D4037]">بانتظار</span>
                <strong className="text-sm font-extrabold text-[#2C1E14]">
                  {medicalStats.pendingCount}
                </strong>
              </div>
            </div>

            {medicalAppointment && (
              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3.5 space-y-1 text-xs text-[#4A3525]">
                <p>
                  <strong>المركز الطبي:</strong> {medicalAppointment.clinicName}
                </p>
                <p>
                  <strong>الموعد:</strong> {medicalAppointment.appointmentDate} •{" "}
                  {medicalAppointment.appointmentTime}
                </p>
                <p>
                  <strong>نظارة / عدسات:</strong>{" "}
                  {medicalAppointment.wearsGlassesOrLens ? "نعم، مستخدم" : "لا"}
                </p>
              </div>
            )}

            <Link
              href="/Tareqi/MedicalExam"
              className="block w-full text-center py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition shadow-xs"
            >
              إدارة وتفاصيل الفحص الطبي ←
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}