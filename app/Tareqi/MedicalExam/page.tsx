"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type CheckStatus = "بانتظار الفحص" | "لائق" | "يحتاج متابعة";

interface MedicalCheckItem {
  id: string;
  title: string;
  category: string;
  description: string;
  requirement: string;
  status: CheckStatus;
  doctorNote: string;
}

interface MedicalAppointmentData {
  applicantName: string;
  nationalId: string;
  phone: string;
  licenseCategory: string;
  clinicName: string;
  appointmentDate: string;
  appointmentTime: string;
  wearsGlassesOrLens: boolean;
}

const STORAGE_KEY = "tareqi_medical_exam_v1";

const INITIAL_CHECKS: MedicalCheckItem[] = [
  {
    id: "vision-acuity",
    title: "فحص حدة النظر والإبصار",
    category: "العيون والنظر",
    description:
      "التحقق من وضوح الرؤية عن بُعد وقراءة اللوحات والإشارات المرورية في مختلف ظروف الإضاءة.",
    requirement:
      "يُسمح باستخدام النظارات الطبية أو العدسات اللاصقة بشرط تحقيق حدة النظر المطلوبة للقيادة.",
    status: "بانتظار الفحص",
    doctorNote: "",
  },
  {
    id: "color-vision",
    title: "فحص تمييز الألوان والإشارات الضوئية",
    category: "العيون والنظر",
    description:
      "التأكد من قدرة المتقدم على التمييز الدقيق بين الألوان الأساسية لإشارات المرور والمركبات.",
    requirement:
      "التمييز الواضح للأحمر والأخضر والأصفر وضمان عدم التباس الإشارات أثناء القيادة.",
    status: "بانتظار الفحص",
    doctorNote: "",
  },
  {
    id: "field-of-vision",
    title: "فحص مجال الرؤية الجانبية والعمق",
    category: "العيون والنظر",
    description:
      "قياس زاوية الرؤية المحيطية وتقدير المسافات أثناء تغيير المسارات والاصطفاف والالتفاف.",
    requirement:
      "مجال رؤية كافٍ لمراقبة المرايا الجانبية والنقاط العمياء والمركبات القادمة من الجوانب.",
    status: "بانتظار الفحص",
    doctorNote: "",
  },
  {
    id: "hearing-check",
    title: "فحص السمع والاستجابة الصوتية",
    category: "السمع والانتباه",
    description:
      "التأكد من سلامة السمع وسرعة الاستجابة للتنبيهات الصوتية والمنبهات المرورية في الطريق.",
    requirement:
      "القدرة على سماع المنبهات التحذيرية وأصوات الطوارئ أو استخدام معينة سمعية معتمدة.",
    status: "بانتظار الفحص",
    doctorNote: "",
  },
  {
    id: "general-fitness",
    title: "فحص اللياقة العامة والجهاز العصبي والحركي",
    category: "الصحة العامة",
    description:
      "تقييم الحالة الصحية العامة، ضغط الدم، التوازن، وسلامة حركة الأطراف اللازمة للتحكم بالمقود والدواسات.",
    requirement:
      "خلوّ المتقدم من الحالات التي تسبب فقدان الوعي المفاجئ أو تعيق التحكم الآمن بالمركبة.",
    status: "بانتظار الفحص",
    doctorNote: "",
  },
];

const INITIAL_APPOINTMENT: MedicalAppointmentData = {
  applicantName: "أحمد محمود الحلبي",
  nationalId: "0201-0098412",
  phone: "0944-582-910",
  licenseCategory: "فئة (ب) - خصوصي",
  clinicName: "المركز الطبي المعتمد للسائقين - حلب",
  appointmentDate: "2026-12-12",
  appointmentTime: "10:30 صباحاً",
  wearsGlassesOrLens: false,
};

export default function MedicalExamPage() {
  const [checks, setChecks] = useState<MedicalCheckItem[]>(INITIAL_CHECKS);
  const [appointment, setAppointment] =
    useState<MedicalAppointmentData>(INITIAL_APPOINTMENT);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.checks) && parsed.checks.length > 0) {
          setChecks(parsed.checks);
        }
        if (parsed.appointment) {
          setAppointment({ ...INITIAL_APPOINTMENT, ...parsed.appointment });
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, []);

  const persistState = (
    nextChecks: MedicalCheckItem[],
    nextAppointment: MedicalAppointmentData
  ) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ checks: nextChecks, appointment: nextAppointment })
      );
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const handleStatusChange = (id: string, status: CheckStatus) => {
    const updated = checks.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    setChecks(updated);
    persistState(updated, appointment);
  };

  const handleNoteChange = (id: string, doctorNote: string) => {
    const updated = checks.map((item) =>
      item.id === id ? { ...item, doctorNote } : item
    );
    setChecks(updated);
    persistState(updated, appointment);
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    persistState(checks, appointment);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleResetAll = () => {
    setChecks(INITIAL_CHECKS);
    setAppointment(INITIAL_APPOINTMENT);
    persistState(INITIAL_CHECKS, INITIAL_APPOINTMENT);
  };

  const summary = useMemo(() => {
    const total = checks.length;
    const fitCount = checks.filter((c) => c.status === "لائق").length;
    const followUpCount = checks.filter((c) => c.status === "يحتاج متابعة").length;
    const pendingCount = checks.filter((c) => c.status === "بانتظار الفحص").length;
    const progressPercent = Math.round((fitCount / total) * 100);
    const overallStatus =
      fitCount === total
        ? "لائق طبياً للحصول على الشهادة"
        : followUpCount > 0
        ? "يتطلب استكمال متابعة طبية"
        : "قيد إجراء الفحوصات الطبية";

    return {
      total,
      fitCount,
      followUpCount,
      pendingCount,
      progressPercent,
      overallStatus,
    };
  }, [checks]);

  const getBadgeStyle = (status: CheckStatus) => {
    switch (status) {
      case "لائق":
        return "bg-emerald-100 text-emerald-900 border border-emerald-300";
      case "يحتاج متابعة":
        return "bg-rose-100 text-rose-900 border border-rose-300";
      default:
        return "bg-[#F3E8D8] text-[#4A3525] border border-[#D7C0A3]";
    }
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FAF6F0] text-[#2C1E14] py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* الترويسة والإحصائيات */}
        <header className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DFCCB4] pb-5">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#6D1A2B] text-[#FAF6F0]">
                السلامة الصحية للقيادة • منصة طريقي
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2C1E14] pt-0.5">
                الفحص الطبي للمقبلين على شهادة السواقة
              </h1>
              <p className="text-sm text-[#4A3525] max-w-2xl leading-relaxed">
                متابعة الفحوصات الطبية الأساسية للنظر، الألوان، السمع، واللياقة العامة قبل التقدم
                للامتحانات وتثبيت ملف شهادة القيادة.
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
                href="/Tareqi/PracticalExam"
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
              >
                الانتقال للفحص العملي ←
              </Link>
            </div>
          </div>

          {/* بطاقات ملخص الحالة الطبية */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">نسبة الجاهزية الطبية</p>
              <p className="text-2xl font-extrabold text-[#6D1A2B] mt-1">
                {summary.progressPercent}%
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">بنود لائقة</p>
              <p className="text-2xl font-extrabold text-emerald-800 mt-1">
                {summary.fitCount} / {summary.total}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">تحتاج متابعة</p>
              <p className="text-2xl font-extrabold text-rose-800 mt-1">
                {summary.followUpCount}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4">
              <p className="text-xs text-[#5D4037]">بانتظار الفحص</p>
              <p className="text-2xl font-extrabold text-[#2C1E14] mt-1">
                {summary.pendingCount}
              </p>
            </div>
          </div>

          {/* شريط الإنجاز والحالة العامة */}
          <div className="rounded-2xl bg-[#2C1E14] text-[#FAF6F0] p-4 sm:p-5 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span>
                الحالة الطبية الحالية:{" "}
                <strong className="text-[#F3D5DB]">{summary.overallStatus}</strong>
              </span>
              <span className="text-[#E6D5BE]">
                الموعد المسجل: {appointment.appointmentDate} • {appointment.appointmentTime}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#6D1A2B] transition-all duration-300"
                style={{ width: `${summary.progressPercent}%` }}
              />
            </div>
          </div>
        </header>

        {/* شبكة المحتوى: تفاصيل الفحوصات + بيانات وموعد الفحص الطبي */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
          {/* قائمة الفحوصات الطبية المطلوبة */}
          <section className="lg:col-span-2 rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFCCB4] pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#6D1A2B]">
                  بنود الفحص الطبي المطلوبة
                </h2>
                <p className="text-xs sm:text-sm text-[#4A3525]">
                  حدّث نتيجة كل فحص طبي وسجّل الملاحظات الطبية الخاصة بالمتقدم.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAll}
                className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold border border-[#D7C0A3] bg-[#FAF6F0] text-[#4A3525] hover:border-[#6D1A2B] hover:text-[#6D1A2B] transition cursor-pointer"
              >
                إعادة ضبط السجل
              </button>
            </div>

            <div className="space-y-4">
              {checks.map((item, idx) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-5 space-y-3.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#F3E8D8] text-[#2C1E14] border border-[#D7C0A3]">
                          بند #{idx + 1} • {item.category}
                        </span>
                        <span
                          className={`text-xs font-extrabold px-3 py-0.5 rounded-full ${getBadgeStyle(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-[#2C1E14] pt-0.5">
                        {item.title}
                      </h3>
                    </div>

                    <select
                      aria-label={`حالة ${item.title}`}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value as CheckStatus)
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3E8D8] border border-[#D7C0A3] text-xs font-extrabold text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B] shrink-0"
                    >
                      <option value="بانتظار الفحص">بانتظار الفحص</option>
                      <option value="لائق">لائق</option>
                      <option value="يحتاج متابعة">يحتاج متابعة</option>
                    </select>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A3525] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="rounded-xl bg-[#F3E8D8]/75 border border-[#E6D7C3] px-3.5 py-2.5 text-xs text-[#2C1E14]">
                    <strong className="text-[#6D1A2B]">المتطلب الطبي: </strong>
                    {item.requirement}
                  </div>

                  <div>
                    <label
                      htmlFor={`note-${item.id}`}
                      className="block text-[11px] font-bold text-[#5D4037] mb-1"
                    >
                      ملاحظة الطبيب أو تذكير المتقدم:
                    </label>
                    <input
                      id={`note-${item.id}`}
                      type="text"
                      value={item.doctorNote}
                      onChange={(e) => handleNoteChange(item.id, e.target.value)}
                      placeholder="مثال: يُشترط ارتداء النظارة الطبية أثناء القيادة..."
                      className="w-full rounded-xl bg-[#F3ECE0]/65 border border-[#D7C0A3] px-3.5 py-2 text-xs sm:text-sm text-[#2C1E14] focus:outline-none focus:border-[#6D1A2B]"
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* نموذج بيانات المتقدم وموعد الفحص الطبي */}
          <aside className="rounded-3xl bg-[#F3E8D8] border border-[#DFCCB4] p-6 shadow-xs space-y-5">
            <div className="border-b border-[#DFCCB4] pb-3.5 space-y-1">
              <h2 className="text-lg font-extrabold text-[#6D1A2B]">
                بيانات وموعد الفحص الطبي
              </h2>
              <p className="text-xs text-[#4A3525]">
                سجّل بيانات المتقدم والمركز الطبي المعتمد وتاريخ الموعد.
              </p>
            </div>

            {savedBanner && (
              <div className="rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 px-4 py-2.5 text-xs font-extrabold">
                تم حفظ بيانات وموعد الفحص الطبي بنجاح.
              </div>
            )}

            <form onSubmit={handleAppointmentSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">اسم المتقدم *</label>
                <input
                  type="text"
                  required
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
                <label className="block text-xs font-bold mb-1">الرقم الوطني / الهوية</label>
                <input
                  type="text"
                  value={appointment.nationalId}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      nationalId: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">رقم الهاتف *</label>
                <input
                  type="tel"
                  required
                  value={appointment.phone}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm text-right focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">فئة الشهادة المطلوبة</label>
                <select
                  value={appointment.licenseCategory}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      licenseCategory: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl bg-[#FAF6F0] border border-[#D7C0A3] px-3.5 py-2 text-sm font-bold focus:outline-none focus:border-[#6D1A2B]"
                >
                  <option value="فئة (ب) - خصوصي">فئة (ب) - خصوصي</option>
                  <option value="فئة (ج) - عمومي / نقل">فئة (ج) - عمومي / نقل</option>
                  <option value="دراجة آلية">دراجة آلية</option>
                </select>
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

              <label className="flex items-center gap-2.5 rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-3 text-xs font-bold text-[#2C1E14] cursor-pointer">
                <input
                  type="checkbox"
                  checked={appointment.wearsGlassesOrLens}
                  onChange={(e) =>
                    setAppointment((prev) => ({
                      ...prev,
                      wearsGlassesOrLens: e.target.checked,
                    }))
                  }
                  className="accent-[#6D1A2B] w-4 h-4"
                />
                <span>أستخدم نظارة طبية أو عدسات لاصقة</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] hover:opacity-95 transition shadow-xs cursor-pointer"
              >
                حفظ بيانات وموعد الفحص
              </button>
            </form>

            {/* إرشادات سريعة قبل الفحص الطبي */}
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E6D7C3] p-4 space-y-2 text-xs text-[#4A3525]">
              <h3 className="font-extrabold text-[#6D1A2B]">نصائح قبل الذهاب للفحص الطبي</h3>
              <ul className="space-y-1.5 list-disc pr-4">
                <li>أحضر بطاقتك الشخصية أو جواز السفر ونظارتك إن كنت تستخدمها.</li>
                <li>احرص على قسط كافٍ من النوم والراحة قبل موعد فحص النظر والانتباه.</li>
                <li>أبلغ الطبيب بأي أدوية منتظمة أو حالات صحية لضمان التوجيه السليم.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}