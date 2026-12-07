"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type AttendanceState = "حاضر" | "غائب" | "مؤجل" | "بانتظار التفقد";

interface PracticalLessonRecord {
  id: number;
  lessonNumber: number;
  title: string;
  date: string;
  time: string;
  location: string;
  instructorName: string;
  status: AttendanceState;
  note: string;
}

interface StudentAttendanceProfile {
  studentId: string;
  studentName: string;
  phone: string;
  schoolName: string;
  licenseType: string;
  instructorName: string;
  lessons: PracticalLessonRecord[];
}

const STORAGE_KEY = "tareqi_multi_student_attendance_v1";

const INITIAL_STUDENTS_ATTENDANCE: StudentAttendanceProfile[] = [
  {
    studentId: "STD-2026-101",
    studentName: "أحمد محمود الحلبي",
    phone: "0944-582-910",
    schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
    licenseType: "فئة (ب) - خصوصي • غيار عادي",
    instructorName: "أ. سامر الحسن",
    lessons: [
      {
        id: 1011,
        lessonNumber: 1,
        title: "التعرف على المركبة، المرايا، والانطلاق السلس",
        date: "2026-12-01",
        time: "10:00 ص – 11:00 ص",
        location: "مضمار الشهباء التدريبي",
        instructorName: "أ. سامر الحسن",
        status: "حاضر",
        note: "انطلاق جيد وتحكم واضح بالمقود والمكابح.",
      },
      {
        id: 1012,
        lessonNumber: 2,
        title: "التحكم بالسرعة، التوقف التدريجي، والمنعطفات",
        date: "2026-12-03",
        time: "10:00 ص – 11:00 ص",
        location: "شوارع التدريب - الشهباء",
        instructorName: "أ. سامر الحسن",
        status: "حاضر",
        note: "التزام ممتاز بالمسار والإشارات الضوئية.",
      },
      {
        id: 1013,
        lessonNumber: 3,
        title: "الأولويات المرورية، الدوارات، وممرات المشاة",
        date: "2026-12-05",
        time: "02:00 م – 03:00 م",
        location: "دوار الشهباء والمحيط",
        instructorName: "أ. سامر الحسن",
        status: "غائب",
        note: "غياب بعذر هاتفي قبل الموعد بساعة.",
      },
      {
        id: 1014,
        lessonNumber: 4,
        title: "الرَكن الموازي والاصطفاف الخلفي بين المركبات",
        date: "2026-12-07",
        time: "11:00 ص – 12:00 م",
        location: "ساحة الاصطفاف العملية",
        instructorName: "أ. سامر الحسن",
        status: "بانتظار التفقد",
        note: "",
      },
    ],
  },
  {
    studentId: "STD-2026-102",
    studentName: "سارة عبدالكريم قدور",
    phone: "0933-419-205",
    schoolName: "مدرسة الفرقان النموذجية للسواقة",
    licenseType: "فئة (ب) - خصوصي • غيار أوتوماتيك",
    instructorName: "أ. ريم العبدالله",
    lessons: [
      {
        id: 1021,
        lessonNumber: 1,
        title: "ضبط المقعد والمرايا والقيادة داخل المضمار",
        date: "2026-12-02",
        time: "11:30 ص – 12:30 م",
        location: "مضمار الفرقان التدريبي",
        instructorName: "أ. ريم العبدالله",
        status: "حاضر",
        note: "استجابة سريعة وهدوء أثناء القيادة.",
      },
      {
        id: 1022,
        lessonNumber: 2,
        title: "الاصطفاف الموازي والعمودي في الساحات",
        date: "2026-12-04",
        time: "11:30 ص – 12:30 م",
        location: "ساحة التدريب - الفرقان",
        instructorName: "أ. ريم العبدالله",
        status: "حاضر",
        note: "أتقنت الاصطفاف من المحاولة الثانية.",
      },
      {
        id: 1023,
        lessonNumber: 3,
        title: "محاكاة مسار الفحص العملي النهائي",
        date: "2026-12-08",
        time: "12:00 م – 01:00 م",
        location: "مسار الفحص المعتمد",
        instructorName: "أ. ريم العبدالله",
        status: "بانتظار التفقد",
        note: "",
      },
    ],
  },
  {
    studentId: "STD-2026-103",
    studentName: "محمد نور الدين شحادة",
    phone: "0955-803-114",
    schoolName: "مدرسة القلعة لتعليم قيادة المركبات",
    licenseType: "فئة (ب) - خصوصي • غيار عادي",
    instructorName: "أ. طارق المنصور",
    lessons: [
      {
        id: 1031,
        lessonNumber: 1,
        title: "أساسيات الدبرياج ونقل السرعات الأول والثاني",
        date: "2026-12-01",
        time: "01:00 م – 02:00 م",
        location: "مضمار القلعة - الموكامبو",
        instructorName: "أ. طارق المنصور",
        status: "حاضر",
        note: "تحكم جيد بنقطة الوصل.",
      },
      {
        id: 1032,
        lessonNumber: 2,
        title: "الانطلاق على المرتفعات والمنحدرات",
        date: "2026-12-04",
        time: "01:00 م – 02:00 م",
        location: "مرتفعات التدريب الميداني",
        instructorName: "أ. طارق المنصور",
        status: "مؤجل",
        note: "تم التأجيل بسبب الأمطار الغزيرة.",
      },
      {
        id: 1033,
        lessonNumber: 3,
        title: "القيادة في الحركة المرورية النشطة",
        date: "2026-12-07",
        time: "02:00 م – 03:00 م",
        location: "محور الموكامبو - الشهباء",
        instructorName: "أ. طارق المنصور",
        status: "بانتظار التفقد",
        note: "",
      },
    ],
  },
  {
    studentId: "STD-2026-201",
    studentName: "نور الهدى صباغ",
    phone: "0945-310-882",
    schoolName: "مدرسة الحمدانية المتطورة للقيادة",
    licenseType: "فئة (ب) - خصوصي • غيار أوتوماتيك",
    instructorName: "أ. ندى الخطيب",
    lessons: [
      {
        id: 2011,
        lessonNumber: 1,
        title: "التعرف على لوحة القيادة والانطلاق الآمن",
        date: "2026-12-02",
        time: "10:00 ص – 11:00 ص",
        location: "مضمار الحمدانية",
        instructorName: "أ. ندى الخطيب",
        status: "حاضر",
        note: "حضور في الموعد المحدد وأداء متزن.",
      },
      {
        id: 2012,
        lessonNumber: 2,
        title: "الالتفاف والدوران واستخدام الغمازات",
        date: "2026-12-05",
        time: "10:00 ص – 11:00 ص",
        location: "شوارع الحمدانية",
        instructorName: "أ. ندى الخطيب",
        status: "غائب",
        note: "لم تحضر الموعد دون إشعار مسبق.",
      },
    ],
  },
];

export default function PracticalAttendancePage() {
  const [studentsList, setStudentsList] = useState<StudentAttendanceProfile[]>(
    INITIAL_STUDENTS_ATTENDANCE
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    INITIAL_STUDENTS_ATTENDANCE[0].studentId
  );

  const [statusFilter, setStatusFilter] = useState<"الكل" | AttendanceState>("الكل");
  const [searchTerm, setSearchTerm] = useState("");

  // نموذج إضافة درس عملي للطالب المحدد
  const [showAddLessonForm, setShowAddLessonForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("2026-12-12");
  const [newTime, setNewTime] = useState("10:00 ص – 11:00 ص");
  const [newLocation, setNewLocation] = useState("مضمار التدريب المعتمد");

  // نموذج إضافة طالب جديد إلى قائمة التفقد
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentPhone, setNewStudentPhone] = useState("");
  const [newStudentInstructor, setNewStudentInstructor] = useState("أ. سامر الحسن");
  const [newStudentLicense, setNewStudentLicense] = useState(
    "فئة (ب) - خصوصي • غيار أوتوماتيك"
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setStudentsList(parsed);
          setSelectedStudentId(parsed[0].studentId);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const saveStudentsData = (next: StudentAttendanceProfile[]) => {
    setStudentsList(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const activeStudent = useMemo(
    () =>
      studentsList.find((s) => s.studentId === selectedStudentId) ||
      studentsList[0],
    [studentsList, selectedStudentId]
  );

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    setStatusFilter("الكل");
    setSearchTerm("");
    setShowAddLessonForm(false);
  };

  const handleMarkAttendance = (lessonId: number, status: AttendanceState) => {
    const updated = studentsList.map((std) => {
      if (std.studentId !== activeStudent.studentId) return std;
      return {
        ...std,
        lessons: std.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, status } : lesson
        ),
      };
    });
    saveStudentsData(updated);
  };

  const handleNoteChange = (lessonId: number, note: string) => {
    const updated = studentsList.map((std) => {
      if (std.studentId !== activeStudent.studentId) return std;
      return {
        ...std,
        lessons: std.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, note } : lesson
        ),
      };
    });
    saveStudentsData(updated);
  };

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate.trim()) return;

    const nextNumber =
      activeStudent.lessons.reduce(
        (max, item) => Math.max(max, item.lessonNumber),
        0
      ) + 1;

    const created: PracticalLessonRecord = {
      id: Date.now(),
      lessonNumber: nextNumber,
      title: newTitle.trim(),
      date: newDate,
      time: newTime.trim() || "10:00 ص – 11:00 ص",
      location: newLocation.trim() || "مضمار التدريب",
      instructorName: activeStudent.instructorName,
      status: "بانتظار التفقد",
      note: "",
    };

    const updated = studentsList.map((std) =>
      std.studentId === activeStudent.studentId
        ? { ...std, lessons: [...std.lessons, created] }
        : std
    );

    saveStudentsData(updated);
    setNewTitle("");
    setShowAddLessonForm(false);
  };

  const handleAddStudentProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentPhone.trim()) return;

    const newId = `STD-2026-${Math.floor(300 + Math.random() * 699)}`;
    const createdStudent: StudentAttendanceProfile = {
      studentId: newId,
      studentName: newStudentName.trim(),
      phone: newStudentPhone.trim(),
      schoolName: "مدرسة الشهباء الحديثة لتعليم القيادة",
      licenseType: newStudentLicense,
      instructorName: newStudentInstructor.trim() || "أ. سامر الحسن",
      lessons: [
        {
          id: Date.now(),
          lessonNumber: 1,
          title: "الحصة التمهيدية: التعرف على المركبة والانطلاق السلس",
          date: "2026-12-10",
          time: "10:00 ص – 11:00 ص",
          location: "مضمار التدريب العملي",
          instructorName: newStudentInstructor.trim() || "أ. سامر الحسن",
          status: "بانتظار التفقد",
          note: "",
        },
      ],
    };

    const updated = [createdStudent, ...studentsList];
    saveStudentsData(updated);
    setSelectedStudentId(newId);
    setNewStudentName("");
    setNewStudentPhone("");
    setShowAddStudentForm(false);
  };

  const handleResetDefault = () => {
    saveStudentsData(INITIAL_STUDENTS_ATTENDANCE);
    setSelectedStudentId(INITIAL_STUDENTS_ATTENDANCE[0].studentId);
    setStatusFilter("الكل");
    setSearchTerm("");
  };

  const stats = useMemo(() => {
    const lessons = activeStudent.lessons;
    const total = lessons.length;
    const present = lessons.filter((l) => l.status === "حاضر").length;
    const absent = lessons.filter((l) => l.status === "غائب").length;
    const postponed = lessons.filter((l) => l.status === "مؤجل").length;
    const pending = lessons.filter((l) => l.status === "بانتظار التفقد").length;
    const checkedCount = present + absent;
    const attendanceRate =
      checkedCount > 0 ? Math.round((present / checkedCount) * 100) : 0;

    return { total, present, absent, postponed, pending, attendanceRate };
  }, [activeStudent]);

  const filteredLessons = useMemo(() => {
    return activeStudent.lessons.filter((item) => {
      const matchesStatus =
        statusFilter === "الكل" || item.status === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.instructorName.toLowerCase().includes(q) ||
        `الدرس ${item.lessonNumber}`.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [activeStudent, statusFilter, searchTerm]);

  const getStatusBadge = (status: AttendanceState) => {
    switch (status) {
      case "حاضر":
        return "bg-emerald-100 text-emerald-900 border border-emerald-300";
      case "غائب":
        return "bg-rose-100 text-rose-900 border border-rose-300";
      case "مؤجل":
        return "bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8]";
      default:
        return "bg-[#FAF6F0] text-[#4A3525] border border-[#D7C0A3]";
    }
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-7">
        {/* رأس الصفحة + اختيار الطالب */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                سجل التفقد اليومي • منصة طريقي
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                تفقد حضور وغياب الطلاب عن دروس العملي
              </h1>
              <p className="text-sm text-[#4A3525]">
                اختر الطالب من القائمة أدناه لتسجيل حضوره أو غيابه ومتابعة التزامه في كل درس عملي على حدة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
              <button
                type="button"
                onClick={() => setShowAddStudentForm((prev) => !prev)}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
              >
                {showAddStudentForm ? "إغلاق" : "+ طالب جديد"}
              </button>

              <Link
                href="/Tareqi/StudentProfile"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                بروفايل الطالب
              </Link>
            </div>
          </div>

          {/* نموذج إضافة طالب جديد إلى قائمة التفقد */}
          {showAddStudentForm && (
            <form
              onSubmit={handleAddStudentProfile}
              className="rounded-2xl bg-[#FAF6F0] border border-[#D7C0A3] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5"
            >
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold mb-1">اسم الطالب *</label>
                <input
                  type="text"
                  required
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="أدخل اسم الطالب الثلاثي"
                  className="w-full rounded-xl bg-[#F3ECE0]/60 border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">رقم الهاتف *</label>
                <input
                  type="tel"
                  required
                  value={newStudentPhone}
                  onChange={(e) => setNewStudentPhone(e.target.value)}
                  placeholder="09XXXXXXXX"
                  className="w-full rounded-xl bg-[#F3ECE0]/60 border border-[#D7C0A3] px-3.5 py-2 text-sm text-right focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">الأستاذ المدرب</label>
                <input
                  type="text"
                  value={newStudentInstructor}
                  onChange={(e) => setNewStudentInstructor(e.target.value)}
                  className="w-full rounded-xl bg-[#F3ECE0]/60 border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">نوع التدريب</label>
                <select
                  value={newStudentLicense}
                  onChange={(e) => setNewStudentLicense(e.target.value)}
                  className="w-full rounded-xl bg-[#F3ECE0]/60 border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                >
                  <option value="فئة (ب) - خصوصي • غيار أوتوماتيك">
                    خصوصي • أوتوماتيك
                  </option>
                  <option value="فئة (ب) - خصوصي • غيار عادي">
                    خصوصي • عادي
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer"
                >
                  إضافة الطالب وبدء التفقد
                </button>
              </div>
            </form>
          )}

          {/* قائمة اختيار الطالب */}
          <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#6D1A2B]">
                  اختر الطالب لتفقد حضوره وغيابه ({studentsList.length} طلاب)
                </h2>
                <p className="text-xs text-[#5D4037]">
                  اضغط على اسم الطالب أو اختره من القائمة المنسدلة.
                </p>
              </div>

              <select
                aria-label="اختيار الطالب"
                value={activeStudent.studentId}
                onChange={(e) => handleSelectStudent(e.target.value)}
                className="w-full md:w-80 rounded-xl bg-[#F3E8D8] border border-[#D7C0A3] px-4 py-2.5 text-sm font-extrabold text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
              >
                {studentsList.map((std) => (
                  <option key={std.studentId} value={std.studentId}>
                    {std.studentName} ({std.studentId})
                  </option>
                ))}
              </select>
            </div>

            {/* أزرار اختيار سريعة للطلاب */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {studentsList.map((std) => {
                const isSelected = std.studentId === activeStudent.studentId;
                const presentCount = std.lessons.filter(
                  (l) => l.status === "حاضر"
                ).length;
                const absentCount = std.lessons.filter(
                  (l) => l.status === "غائب"
                ).length;

                return (
                  <button
                    key={std.studentId}
                    type="button"
                    onClick={() => handleSelectStudent(std.studentId)}
                    className={`text-right p-3.5 rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B] shadow-xs"
                        : "bg-[#F3E8D8]/70 text-[#2C1E14] border-[#D7C0A3] hover:border-[#6D1A2B]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[11px] font-bold ${
                          isSelected ? "text-[#FAF6F0]/80" : "text-[#6D1A2B]"
                        }`}
                      >
                        {std.studentId}
                      </span>
                      <span
                        className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-white/15 text-[#FAF6F0]"
                            : "bg-[#FAF6F0] text-[#2C1E14]"
                        }`}
                      >
                        حاضر: {presentCount} • غائب: {absentCount}
                      </span>
                    </div>
                    <p className="font-extrabold text-sm mt-1 truncate">
                      {std.studentName}
                    </p>
                    <p
                      className={`text-xs mt-0.5 truncate ${
                        isSelected ? "text-[#FAF6F0]/85" : "text-[#5D4037]"
                      }`}
                    >
                      المدرب: {std.instructorName}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* شريط بيانات الطالب المحدد حالياً */}
          <div className="rounded-2xl bg-[#2C1E14] text-[#FAF6F0] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                  الطالب المحدد حالياً
                </span>
                <span className="text-xs text-[#E6D5BE] font-bold">
                  {activeStudent.studentId}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                {activeStudent.studentName}
              </h2>
              <p className="text-xs sm:text-sm text-[#E6D5BE]">
                {activeStudent.schoolName} • {activeStudent.licenseType} • المدرب:{" "}
                <strong className="text-[#FAF6F0]">{activeStudent.instructorName}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddLessonForm((prev) => !prev)}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#8A2237] transition cursor-pointer self-start md:self-center shrink-0"
            >
              {showAddLessonForm ? "إلغاء الإضافة" : "+ إضافة درس عملي للطالب"}
            </button>
          </div>

          {/* بطاقات إحصائيات الطالب المحدد */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">نسبة الحضور</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {stats.attendanceRate}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">دروس حاضر</p>
              <p className="text-2xl font-extrabold text-emerald-800 mt-1">
                {stats.present}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">دروس غائب</p>
              <p className="text-2xl font-extrabold text-rose-800 mt-1">
                {stats.absent}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">دروس مؤجلة</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {stats.postponed}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 col-span-2 sm:col-span-1">
              <p className="text-xs text-[#5D4037]">بانتظار التفقد</p>
              <p className="text-2xl font-extrabold text-[#2C1E14] mt-1">
                {stats.pending}
              </p>
            </div>
          </div>

          {/* شريط نسبة الالتزام */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#4A3525]">
              <span>
                معدل التزام {activeStudent.studentName} ({stats.present} حاضر من{" "}
                {stats.present + stats.absent} درس متفقّد)
              </span>
              <span className="text-[#6D1A2B]">{stats.attendanceRate}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#E6D7C3] overflow-hidden">
              <div
                className="h-full bg-[#6D1A2B] transition-all duration-300"
                style={{ width: `${stats.attendanceRate}%` }}
              />
            </div>
          </div>
        </header>

        {/* نموذج إضافة درس عملي جديد للطالب */}
        {showAddLessonForm && (
          <form
            onSubmit={handleAddLesson}
            className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-extrabold text-[#6D1A2B] border-b border-[#DFCCB4] pb-2.5">
              إضافة درس عملي جديد للطالب: {activeStudent.studentName}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">عنوان الدرس العملي *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: التدريب على الدوارات وتغيير المسار"
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">التاريخ *</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">الوقت</label>
                <input
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-bold mb-1">موقع الدرس</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-xl text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition cursor-pointer"
                >
                  حفظ الدرس
                </button>
              </div>
            </div>
          </form>
        )}

        {/* أدوات البحث والفلترة وقائمة دروس الطالب */}
        <section className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`ابحث في دروس ${activeStudent.studentName}...`}
              className="w-full md:w-80 rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-4 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
            />

            <div className="flex flex-wrap items-center gap-2">
              {(
                ["الكل", "حاضر", "غائب", "مؤجل", "بانتظار التفقد"] as const
              ).map((st) => {
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      active
                        ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B]"
                        : "bg-[#FAF6F0] text-[#4A3525] border-[#D7C0A3] hover:border-[#6D1A2B]"
                    }`}
                  >
                    {st}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleResetDefault}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-[#5D4037] hover:text-[#6D1A2B] underline cursor-pointer"
              >
                إعادة ضبط
              </button>
            </div>
          </div>

          <div className="space-y-4 pt-1">
            {filteredLessons.length > 0 ? (
              filteredLessons.map((lesson) => (
                <article
                  key={lesson.id}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-5 space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#F3E8D8] text-[#2C1E14] border border-[#D7C0A3]">
                          الدرس #{lesson.lessonNumber}
                        </span>
                        <span
                          className={`text-xs font-extrabold px-3 py-0.5 rounded-full ${getStatusBadge(
                            lesson.status
                          )}`}
                        >
                          {lesson.status}
                        </span>
                        <span className="text-xs font-bold text-[#6D1A2B]">
                          {lesson.date} • {lesson.time}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-[#2C1E14] pt-0.5">
                        {lesson.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#4A3525]">
                        الموقع: <strong>{lesson.location}</strong> • المدرب:{" "}
                        <strong>{lesson.instructorName}</strong>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMarkAttendance(lesson.id, "حاضر")}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                          lesson.status === "حاضر"
                            ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                            : "bg-[#F3E8D8] text-emerald-900 border-emerald-300 hover:bg-emerald-50"
                        }`}
                      >
                        ✓ حاضر
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMarkAttendance(lesson.id, "غائب")}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                          lesson.status === "غائب"
                            ? "bg-rose-700 text-white border-rose-700 shadow-xs"
                            : "bg-[#F3E8D8] text-rose-900 border-rose-300 hover:bg-rose-50"
                        }`}
                      >
                        ✕ غائب
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMarkAttendance(lesson.id, "مؤجل")}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                          lesson.status === "مؤجل"
                            ? "bg-[#6D1A2B] text-[#FAF6F0] border-[#6D1A2B] shadow-xs"
                            : "bg-[#F3E8D8] text-[#6D1A2B] border-[#D7C0A3] hover:border-[#6D1A2B]"
                        }`}
                      >
                        مؤجل
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`note-${lesson.id}`}
                      className="block text-[11px] font-bold text-[#5D4037] mb-1"
                    >
                      ملاحظة التفقد / سبب الغياب أو التأجيل:
                    </label>
                    <input
                      id={`note-${lesson.id}`}
                      type="text"
                      value={lesson.note}
                      onChange={(e) => handleNoteChange(lesson.id, e.target.value)}
                      placeholder="أضف ملاحظة حول حضور الطالب أو سبب الغياب..."
                      className="w-full rounded-xl bg-[#F3ECE0]/65 border border-[#D7C0A3] px-3.5 py-2 text-xs sm:text-sm text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
                    />
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-8 text-center text-sm text-[#5D4037]">
                لا توجد دروس عملية مطابقة للبحث أو الفلتر المحدد.
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}