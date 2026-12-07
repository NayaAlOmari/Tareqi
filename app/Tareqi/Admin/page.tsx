"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type AdminTab = "overview" | "students" | "medical" | "schools-instructors";
type MedicalStatus = "بانتظار الفحص" | "لائق" | "يحتاج متابعة";

interface StudentRecord {
  id: string;
  studentId: string;
  fullName: string;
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
}

interface MedicalCheckRecord {
  id: string;
  title: string;
  category: string;
  status: MedicalStatus;
  doctorNote?: string;
}

interface MedicalAppointmentRecord {
  applicantName: string;
  nationalId: string;
  phone: string;
  licenseCategory: string;
  clinicName: string;
  appointmentDate: string;
  appointmentTime: string;
  wearsGlassesOrLens: boolean;
}

interface SchoolInstructorItem {
  id: string;
  schoolName: string;
  city: string;
  instructorName: string;
  specialty: string;
  rating: string;
  status: "نشط" | "إجازة مؤقتة";
}

const ADMIN_STORAGE_KEY = "tareqi_admin_portal_v1";
const PROFILE_STORAGE_KEY = "tareqi_student_profile_v1";
const MEDICAL_STORAGE_KEY = "tareqi_medical_exam_v1";

const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "stu-1",
    studentId: "STD-2026-101",
    fullName: "أحمد محمود الحلبي",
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
  },
  {
    id: "stu-2",
    studentId: "STD-2026-102",
    fullName: "ليلى يوسف الشامي",
    phone: "0933-412-774",
    district: "المزة - دمشق",
    schoolName: "أكاديمية الشام لتعليم القيادة",
    instructorName: "أ. رامي الدمشقي",
    licenseType: "فئة (ب) - خصوصي",
    gearType: "أوتوماتيك",
    completedLessons: 10,
    totalLessons: 12,
    attendanceRate: 95,
    nextLesson: "2026-12-10 • 12:30 م",
  },
  {
    id: "stu-3",
    studentId: "STD-2026-103",
    fullName: "طارق عدنان الخالد",
    phone: "0988-209-641",
    district: "الحميدية - حمص",
    schoolName: "مركز العاصي للتدريب العملي",
    instructorName: "أ. مازن العلي",
    licenseType: "فئة (ج) - عمومي / نقل",
    gearType: "عادي",
    completedLessons: 6,
    totalLessons: 16,
    attendanceRate: 80,
    nextLesson: "2026-12-11 • 09:00 ص",
  },
];

const DEFAULT_MEDICAL_CHECKS: MedicalCheckRecord[] = [
  { id: "vision-acuity", title: "فحص حدة النظر والإبصار", category: "العيون والنظر", status: "بانتظار الفحص", doctorNote: "" },
  { id: "color-vision", title: "فحص تمييز الألوان والإشارات الضوئية", category: "العيون والنظر", status: "بانتظار الفحص", doctorNote: "" },
  { id: "field-of-vision", title: "فحص مجال الرؤية الجانبية والعمق", category: "العيون والنظر", status: "بانتظار الفحص", doctorNote: "" },
  { id: "hearing-check", title: "فحص السمع والاستجابة الصوتية", category: "السمع والانتباه", status: "بانتظار الفحص", doctorNote: "" },
  { id: "general-fitness", title: "فحص اللياقة العامة والجهاز العصبي والحركي", category: "الصحة العامة", status: "بانتظار الفحص", doctorNote: "" },
];

const DEFAULT_APPOINTMENT: MedicalAppointmentRecord = {
  applicantName: "أحمد محمود الحلبي",
  nationalId: "0201-0098412",
  phone: "0944-582-910",
  licenseCategory: "فئة (ب) - خصوصي",
  clinicName: "المركز الطبي المعتمد للسائقين - دمشق",
  appointmentDate: "2026-12-12",
  appointmentTime: "10:30 صباحاً",
  wearsGlassesOrLens: false,
};

const INITIAL_STAFF: SchoolInstructorItem[] = [
  {
    id: "stf-1",
    schoolName: "أكاديمية الشام لتعليم القيادة",
    city: "دمشق",
    instructorName: "أ. رامي الدمشقي",
    specialty: "قيادة مدنية ودوارات • غيار عادي وأوتوماتيك",
    rating: "4.9 / 5",
    status: "نشط",
  },
  {
    id: "stf-2",
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    city: "حلب",
    instructorName: "أ. سامر الحسن",
    specialty: "اصطفاف ومناورات الفحص العملي",
    rating: "4.8 / 5",
    status: "نشط",
  },
  {
    id: "stf-3",
    schoolName: "مركز العاصي للتدريب العملي",
    city: "حمص",
    instructorName: "أ. مازن العلي",
    specialty: "قيادة الطرق السريعة والمركبات المتوسطة",
    rating: "4.7 / 5",
    status: "إجازة مؤقتة",
  },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [staff, setStaff] = useState<SchoolInstructorItem[]>(INITIAL_STAFF);

  const [medicalChecks, setMedicalChecks] = useState<MedicalCheckRecord[]>(
    DEFAULT_MEDICAL_CHECKS
  );
  const [appointment, setAppointment] = useState<MedicalAppointmentRecord>(
    DEFAULT_APPOINTMENT
  );

  // نموذج إضافة طالب جديد
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentPhone, setNewStudentPhone] = useState("");
  const [newStudentDistrict, setNewStudentDistrict] = useState("المزة - دمشق");
  const [newStudentSchool, setNewStudentSchool] = useState(
    "أكاديمية الشام لتعليم القيادة"
  );
  const [newStudentInstructor, setNewStudentInstructor] =
    useState("أ. رامي الدمشقي");
  const [newStudentLicense, setNewStudentLicense] =
    useState("فئة (ب) - خصوصي");
  const [newStudentGear, setNewStudentGear] = useState<"عادي" | "أوتوماتيك">(
    "عادي"
  );
  const [newStudentTotalLessons, setNewStudentTotalLessons] = useState(12);

  // نموذج إضافة مدرسة / أستاذ
  const [newSchoolName, setNewSchoolName] = useState("");
  const [newCityName, setNewCityName] = useState("دمشق");
  const [newInstructorName, setNewInstructorName] = useState("");
  const [newSpecialty, setNewSpecialty] = useState(
    "تدريب عملي وقواعد الطريق"
  );

  const [announcement, setAnnouncement] = useState(
    "تنبيه إداري: يُرجى من جميع المتدربين إتمام الفحص الطبي وتحديث سجل الحضور قبل موعد الفحص العملي."
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    try {
      const adminRaw = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (adminRaw) {
        const parsed = JSON.parse(adminRaw);
        if (Array.isArray(parsed.students) && parsed.students.length > 0) {
          setStudents(parsed.students);
        }
        if (Array.isArray(parsed.staff) && parsed.staff.length > 0) {
          setStaff(parsed.staff);
        }
        if (typeof parsed.announcement === "string") {
          setAnnouncement(parsed.announcement);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }

    try {
      const medRaw = localStorage.getItem(MEDICAL_STORAGE_KEY);
      if (medRaw) {
        const parsedMed = JSON.parse(medRaw);
        if (Array.isArray(parsedMed.checks) && parsedMed.checks.length > 0) {
          setMedicalChecks(parsedMed.checks);
        }
        if (parsedMed.appointment) {
          setAppointment({ ...DEFAULT_APPOINTMENT, ...parsedMed.appointment });
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const persistAdminState = (
    nextStudents: StudentRecord[],
    nextStaff: SchoolInstructorItem[],
    nextAnnouncement: string
  ) => {
    try {
      localStorage.setItem(
        ADMIN_STORAGE_KEY,
        JSON.stringify({
          students: nextStudents,
          staff: nextStaff,
          announcement: nextAnnouncement,
        })
      );
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const persistMedicalState = (
    nextChecks: MedicalCheckRecord[],
    nextAppointment: MedicalAppointmentRecord
  ) => {
    try {
      localStorage.setItem(
        MEDICAL_STORAGE_KEY,
        JSON.stringify({ checks: nextChecks, appointment: nextAppointment })
      );
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const record: StudentRecord = {
      id: `stu-${Date.now()}`,
      studentId: `STD-2026-${100 + students.length + 1}`,
      fullName: newStudentName.trim(),
      phone: newStudentPhone.trim() || "0933-000-000",
      district: newStudentDistrict.trim() || "دمشق",
      schoolName: newStudentSchool.trim() || "أكاديمية الشام لتعليم القيادة",
      instructorName: newStudentInstructor.trim() || "أ. رامي الدمشقي",
      licenseType: newStudentLicense,
      gearType: newStudentGear,
      completedLessons: 0,
      totalLessons: Math.max(1, Number(newStudentTotalLessons) || 12),
      attendanceRate: 100,
      nextLesson: "يُحدد قريباً",
    };

    const nextStudents = [record, ...students];
    setStudents(nextStudents);
    persistAdminState(nextStudents, staff, announcement);
    setNewStudentName("");
    setNewStudentPhone("");
    showToast("تمت إضافة الطالب الجديد إلى سجل الإدارة.");
  };

  const handleUpdateStudentLessons = (id: string, delta: number) => {
    const nextStudents = students.map((s) => {
      if (s.id !== id) return s;
      const nextCompleted = Math.max(
        0,
        Math.min(s.totalLessons, s.completedLessons + delta)
      );
      return { ...s, completedLessons: nextCompleted };
    });
    setStudents(nextStudents);
    persistAdminState(nextStudents, staff, announcement);
  };

  const handleActivateStudentInProfile = (student: StudentRecord) => {
    try {
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({
          fullName: student.fullName,
          studentId: student.studentId,
          nationalId: "0201-0098412",
          phone: student.phone,
          district: student.district,
          schoolName: student.schoolName,
          instructorName: student.instructorName,
          licenseType: student.licenseType,
          gearType: student.gearType,
          completedLessons: student.completedLessons,
          totalLessons: student.totalLessons,
          attendanceRate: student.attendanceRate,
          nextLesson: student.nextLesson,
          medicalSummaryStatus: medicalStats.overallLabel,
          medicalNote: "تمت مزامنة الحالة الطبية من لوحة تحكم الإدمن.",
        })
      );
      showToast(`تم اعتماد "${student.fullName}" كملف نشط في بروفايل الطالب.`);
    } catch {
      showToast("تعذر تحديث ملف الطالب.");
    }
  };

  const handleDeleteStudent = (id: string) => {
    const nextStudents = students.filter((s) => s.id !== id);
    setStudents(nextStudents);
    persistAdminState(nextStudents, staff, announcement);
    showToast("تم حذف سجل الطالب.");
  };

  const handleMedicalCheckStatus = (id: string, status: MedicalStatus) => {
    const nextChecks = medicalChecks.map((c) =>
      c.id === id ? { ...c, status } : c
    );
    setMedicalChecks(nextChecks);
    persistMedicalState(nextChecks, appointment);
    showToast("تم تحديث حالة البند الطبي.");
  };

  const handleSaveMedicalAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    persistMedicalState(medicalChecks, appointment);
    showToast("تم حفظ إعدادات وموعد الفحص الطبي.");
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName.trim() || !newInstructorName.trim()) return;
    const item: SchoolInstructorItem = {
      id: `stf-${Date.now()}`,
      schoolName: newSchoolName.trim(),
      city: newCityName.trim() || "دمشق",
      instructorName: newInstructorName.trim(),
      specialty: newSpecialty.trim() || "تدريب عملي وقواعد الطريق",
      rating: "4.8 / 5",
      status: "نشط",
    };
    const nextStaff = [item, ...staff];
    setStaff(nextStaff);
    persistAdminState(students, nextStaff, announcement);
    setNewSchoolName("");
    setNewInstructorName("");
    showToast("تمت إضافة المدرسة والأستاذ إلى الدليل الإداري.");
  };

  const handleToggleStaffStatus = (id: string) => {
    const nextStaff = staff.map((item) =>
      item.id === id
        ? {
            ...item,
            status:
              item.status === "نشط"
                ? ("إجازة مؤقتة" as const)
                : ("نشط" as const),
          }
        : item
    );
    setStaff(nextStaff);
    persistAdminState(students, nextStaff, announcement);
  };

  const handleSaveAnnouncement = () => {
    persistAdminState(students, staff, announcement);
    showToast("تم حفظ الإعلان الإداري للمنصة.");
  };

  const studentStats = useMemo(() => {
    const totalStudents = students.length;
    const totalCompleted = students.reduce((acc, s) => acc + s.completedLessons, 0);
    const totalPlanned = students.reduce((acc, s) => acc + s.totalLessons, 0);
    const avgAttendance =
      totalStudents > 0
        ? Math.round(
            students.reduce((acc, s) => acc + s.attendanceRate, 0) / totalStudents
          )
        : 0;
    const completionRate =
      totalPlanned > 0 ? Math.round((totalCompleted / totalPlanned) * 100) : 0;

    return {
      totalStudents,
      totalCompleted,
      totalPlanned,
      avgAttendance,
      completionRate,
    };
  }, [students]);

  const medicalStats = useMemo(() => {
    const total = medicalChecks.length || 5;
    const fitCount = medicalChecks.filter((c) => c.status === "لائق").length;
    const followUpCount = medicalChecks.filter(
      (c) => c.status === "يحتاج متابعة"
    ).length;
    const percent = Math.round((fitCount / total) * 100);
    const overallLabel: MedicalStatus =
      fitCount === total
        ? "لائق"
        : followUpCount > 0
        ? "يحتاج متابعة"
        : "بانتظار الفحص";

    return { total, fitCount, followUpCount, percent, overallLabel };
  }, [medicalChecks]);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-7">
        {/* رأس لوحة التحكم */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                إدارة المنصة • لوحة تحكم الإدمن (طريقي)
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                لوحة تحكم إدارة منصة طريقي
              </h1>
              <p className="text-sm text-[#4A3525] leading-relaxed">
                إدارة ملفات الطلاب والحصص العملية، متابعة الجاهزية الطبية والمواعيد، وتنظيم
                المدارس والأساتذة والإعلانات العامة للمنصة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <Link
                href="/Tareqi/StudentProfile"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition"
              >
                بروفايل الطالب
              </Link>
              <Link
                href="/Tareqi/MedicalExam"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                صفحة الفحص الطبي ←
              </Link>
            </div>
          </div>

          {toastMessage && (
            <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-2.5 text-xs sm:text-sm font-extrabold">
              {toastMessage}
            </div>
          )}

          {/* بطاقات KPI الرئيسية */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">إجمالي الطلاب المسجلين</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {studentStats.totalStudents}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">نسبة إنجاز الحصص</p>
              <p className="text-2xl font-extrabold text-[#2C1E14] mt-1">
                {studentStats.completionRate}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">متوسط الحضور والانضباط</p>
              <p className="text-2xl font-extrabold text-emerald-800 mt-1">
                {studentStats.avgAttendance}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">الجاهزية الطبية المعتمدة</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {medicalStats.percent}%
              </p>
            </div>
          </div>

          {/* تبويبات لوحة التحكم */}
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { id: "overview", label: "نظرة عامة وإعلانات" },
              { id: "students", label: "إدارة الطلاب والحصص" },
              { id: "medical", label: "الفحص الطبي والمواعيد" },
              { id: "schools-instructors", label: "المدارس والأساتذة" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer border ${
                    active
                      ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B]"
                      : "bg-[#FAF6F0] text-[#4A3525] border-[#D7C0A3] hover:border-[#6D1A2B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* تبويب 1: نظرة عامة وإعلانات وروابط الموقع */}
        {activeTab === "overview" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-7 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-5">
              <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                الإعلان والتنبيه العام للمنصة
              </h2>

              <p className="text-xs sm:text-sm text-[#4A3525] leading-relaxed">
                تحرير الرسالة التوجيهية أو التنبيه العام الذي يظهر للمشرفين والمتدربين حول
                المواعيد والاختبارات والتدريب العملي.
              </p>

              <textarea
                rows={4}
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                className="w-full rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] p-4 text-sm text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#5D4037]">
                  يتم حفظ الإعلان محلياً في المتصفح ضمن سجل الإدارة.
                </span>
                <button
                  type="button"
                  onClick={handleSaveAnnouncement}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition cursor-pointer"
                >
                  حفظ الإعلان
                </button>
              </div>
            </div>

            <aside className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                اختصارات إدارة أقسام طريقي
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-extrabold">
                <Link
                  href="/Tareqi/StudentProfile"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  بيانات الطالب ←
                </Link>
                <Link
                  href="/Tareqi/MedicalExam"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  الفحص الطبي ←
                </Link>
                <Link
                  href="/Tareqi/PracticalAttendance"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  الحضور والغياب ←
                </Link>
                <Link
                  href="/Tareqi/VehicleBlueprint"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  أقسام المركبات ←
                </Link>
                <Link
                  href="/Tareqi/Signs"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  إشارات المرور ←
                </Link>
                <Link
                  href="/Tareqi/Instructors"
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] hover:border-[#6D1A2B] p-3.5 transition"
                >
                  الأساتذة والتقييم ←
                </Link>
              </div>
            </aside>
          </section>
        )}

        {/* تبويب 2: إدارة الطلاب والحصص */}
        {activeTab === "students" && (
          <section className="space-y-7">
            {/* إضافة طالب جديد */}
            <form
              onSubmit={handleAddStudent}
              className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4"
            >
              <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                إضافة متدرب جديد إلى السجل
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">الاسم الكامل *</label>
                  <input
                    type="text"
                    required
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="مثال: سامر علي المحمود"
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={newStudentPhone}
                    onChange={(e) => setNewStudentPhone(e.target.value)}
                    placeholder="0944-000-000"
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm text-right focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">المدينة / المنطقة</label>
                  <input
                    type="text"
                    value={newStudentDistrict}
                    onChange={(e) => setNewStudentDistrict(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">المدرسة</label>
                  <input
                    type="text"
                    value={newStudentSchool}
                    onChange={(e) => setNewStudentSchool(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">المدرب المسؤول</label>
                  <input
                    type="text"
                    value={newStudentInstructor}
                    onChange={(e) => setNewStudentInstructor(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">فئة الشهادة</label>
                  <input
                    type="text"
                    value={newStudentLicense}
                    onChange={(e) => setNewStudentLicense(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">نوع الغيار</label>
                  <select
                    value={newStudentGear}
                    onChange={(e) =>
                      setNewStudentGear(e.target.value as "عادي" | "أوتوماتيك")
                    }
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
                  >
                    <option value="عادي">عادي</option>
                    <option value="أوتوماتيك">أوتوماتيك</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">عدد الحصص المقررة</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={newStudentTotalLessons}
                    onChange={(e) => setNewStudentTotalLessons(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition cursor-pointer"
                >
                  + إضافة الطالب
                </button>
              </div>
            </form>

            {/* جدول الطلاب */}
            <div className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-xl font-extrabold text-[#6D1A2B]">
                سجل الطلاب والحصص العملية ({students.length})
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#DFCCB4] text-[#5D4037]">
                      <th className="py-3 px-3 font-extrabold">الطالب</th>
                      <th className="py-3 px-3 font-extrabold">المدرسة والمدرب</th>
                      <th className="py-3 px-3 font-extrabold">الفئة والغيار</th>
                      <th className="py-3 px-3 font-extrabold">الحصص المنجزة</th>
                      <th className="py-3 px-3 font-extrabold">الحضور</th>
                      <th className="py-3 px-3 font-extrabold">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6D7C3]">
                    {students.map((stu) => (
                      <tr key={stu.id} className="bg-[#FAF6F0]/75">
                        <td className="py-3.5 px-3">
                          <div className="font-extrabold text-[#2C1E14]">{stu.fullName}</div>
                          <div className="text-[11px] text-[#5D4037]">
                            {stu.studentId} • {stu.district}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-[#2C1E14]">{stu.schoolName}</div>
                          <div className="text-[11px] text-[#6D1A2B] font-bold">
                            {stu.instructorName}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 font-bold">
                          {stu.licenseType} • {stu.gearType}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2 font-extrabold">
                            <button
                              type="button"
                              onClick={() => handleUpdateStudentLessons(stu.id, -1)}
                              className="w-6 h-6 rounded-lg bg-[#F3E8D8] border border-[#D7C0A3] hover:border-[#6D1A2B] cursor-pointer"
                            >
                              -
                            </button>
                            <span>
                              {stu.completedLessons} / {stu.totalLessons}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateStudentLessons(stu.id, 1)}
                              className="w-6 h-6 rounded-lg bg-[#F3E8D8] border border-[#D7C0A3] hover:border-[#6D1A2B] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 font-extrabold text-emerald-800">
                          {stu.attendanceRate}%
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleActivateStudentInProfile(stu)}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer"
                            >
                              اعتماد بالبروفايل
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteStudent(stu.id)}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 transition cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* تبويب 3: إدارة الفحص الطبي والمواعيد */}
        {activeTab === "medical" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-7 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                اعتماد نتائج بنود الفحص الطبي
              </h2>

              <div className="space-y-3">
                {medicalChecks.map((check) => (
                  <div
                    key={check.id}
                    className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-[#5D4037]">
                        {check.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#2C1E14]">
                        {check.title}
                      </h3>
                    </div>

                    <select
                      aria-label={check.title}
                      value={check.status}
                      onChange={(e) =>
                        handleMedicalCheckStatus(
                          check.id,
                          e.target.value as MedicalStatus
                        )
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3E8D8] border border-[#D7C0A3] text-xs font-extrabold text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
                    >
                      <option value="بانتظار الفحص">بانتظار الفحص</option>
                      <option value="لائق">لائق</option>
                      <option value="يحتاج متابعة">يحتاج متابعة</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSaveMedicalAppointment}
              className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                تحديد مركز وموعد الفحص الطبي
              </h2>

              <div>
                <label className="block text-xs font-bold mb-1">اسم المتقدم</label>
                <input
                  type="text"
                  value={appointment.applicantName}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      applicantName: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">المركز الطبي / العيادة</label>
                <input
                  type="text"
                  value={appointment.clinicName}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      clinicName: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">تاريخ الموعد</label>
                  <input
                    type="date"
                    value={appointment.appointmentDate}
                    onChange={(e) =>
                      setAppointment((prev) => ({
                        ...prev,
                        appointmentDate: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">الوقت</label>
                  <input
                    type="text"
                    value={appointment.appointmentTime}
                    onChange={(e) =>
                      setAppointment((prev) => ({
                        ...prev,
                        appointmentTime: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition cursor-pointer"
              >
                حفظ بيانات وموعد الفحص
              </button>
            </form>
          </section>
        )}

        {/* تبويب 4: إدارة المدارس والأساتذة */}
        {activeTab === "schools-instructors" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <form
              onSubmit={handleAddStaff}
              className="lg:col-span-5 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                إضافة مدرسة وأستاذ معتمد
              </h2>

              <div>
                <label className="block text-xs font-bold mb-1">اسم المدرسة *</label>
                <input
                  type="text"
                  required
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  placeholder="مثال: مدرسة الفيحاء لتعليم القيادة"
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">المدينة</label>
                <input
                  type="text"
                  value={newCityName}
                  onChange={(e) => setNewCityName(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">اسم الأستاذ *</label>
                <input
                  type="text"
                  required
                  value={newInstructorName}
                  onChange={(e) => setNewInstructorName(e.target.value)}
                  placeholder="مثال: أ. كريم الأحمد"
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">التخصص التدريبي</label>
                <input
                  type="text"
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition cursor-pointer"
              >
                + حفظ في السجل الإداري
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="text-xl font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-3">
                المدارس والأساتذة المسجلون ({staff.length})
              </h2>

              <div className="space-y-3">
                {staff.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-[#2C1E14]">
                          {item.instructorName}
                        </h3>
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#F3E8D8] text-[#6D1A2B] border border-[#D7C0A3]">
                          {item.schoolName} • {item.city}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A3525]">
                        {item.specialty} • التقييم: <strong>{item.rating}</strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleStaffStatus(item.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer shrink-0 ${
                        item.status === "نشط"
                          ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                          : "bg-rose-100 text-rose-900 border-rose-300"
                      }`}
                    >
                      {item.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}