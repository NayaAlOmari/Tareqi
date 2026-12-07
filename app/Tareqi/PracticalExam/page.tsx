"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface StudentData {
  fullName: string;
  nationalId: string;
  phone: string;
  licenseCategory: string;
  notes: string;
}

interface AssignedSlot {
  examDate: string;
  examDay: string;
  examTime: string;
}

const availableTimeSlots = [
  "09:00 صباحاً",
  "10:30 صباحاً",
  "12:00 ظهراً",
  "01:30 ظهراً",
];

const licenseCategories = [
  "فئة ب - سيارة خاصة (خصوصي)",
  "فئة ج - نقل متوسط / عمومي",
  "فئة أ - دراجة نارية",
];

// دالة لتوليد موعد تلقائي (تاريخ، يوم، ووقت متاح) مع استثناء يوم الجمعة
function generateAutomaticAppointment(offsetDays = 2): AssignedSlot {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + offsetDays);

  // إذا صادف يوم الجمعة (5)، ينتقل تلقائياً ليوم السبت
  if (targetDate.getDay() === 5) {
    targetDate.setDate(targetDate.getDate() + 1);
  }

  const year = targetDate.getFullYear();
  const month = String(targetDate.getMonth() + 1).padStart(2, "0");
  const day = String(targetDate.getDate()).padStart(2, "0");
  const formattedDate = `${year}-${month}-${day}`;

  const arabicDay = targetDate.toLocaleDateString("ar-SY", {
    weekday: "long",
  });

  const randomTime =
    availableTimeSlots[Math.floor(Math.random() * availableTimeSlots.length)];

  return {
    examDate: formattedDate,
    examDay: arabicDay,
    examTime: randomTime,
  };
}

export default function ExamBookingForm() {
  const [studentData, setStudentData] = useState<StudentData>({
    fullName: "",
    nationalId: "",
    phone: "",
    licenseCategory: licenseCategories[0],
    notes: "",
  });

  const [assignedSlot, setAssignedSlot] = useState<AssignedSlot>({
    examDate: "",
    examDay: "",
    examTime: "",
  });

  const [dayOffset, setDayOffset] = useState<number>(2);
  const [idCardFile, setIdCardFile] = useState<File | null>(null);
  const [idCardPreview, setIdCardPreview] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookingCode, setBookingCode] = useState<string>("");

  // تحديد الموعد تلقائياً فور تحميل الصفحة
  useEffect(() => {
    setAssignedSlot(generateAutomaticAppointment(2));
  }, []);

  // زر لاقتراح موعد تلقائي آخر إذا لم يناسب الموعد الأول الطالب
  const handleAssignAnotherSlot = () => {
    const nextOffset = dayOffset + 1;
    setDayOffset(nextOffset);
    setAssignedSlot(generateAutomaticAppointment(nextOffset));
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setStudentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("يرجى اختيار ملف صورة صالح (JPG, PNG, WEBP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("حجم صورة الهوية يجب ألا يتجاوز 5 ميغابايت.");
      return;
    }

    setIdCardFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setIdCardPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (
      !studentData.fullName.trim() ||
      !studentData.nationalId.trim() ||
      !studentData.phone.trim()
    ) {
      setErrorMessage("يرجى تعبئة جميع الحقول الأساسية للطالب.");
      return;
    }

    if (!idCardFile || !idCardPreview) {
      setErrorMessage("يرجى إرفاق صورة الهوية الشخصية قبل تأكيد الموعد.");
      return;
    }

    const randomCode = `TRQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingCode(randomCode);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="rounded-2xl bg-[#F3ECE0] border border-[#E2D3BE] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#DECDB6] pb-5">
          <div>
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
              تم تثبيت الموعد المحدد من النظام بنجاح
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#6D1A2B] mt-2">
              بطاقة تأكيد موعد الفحص
            </h2>
          </div>
          <div className="rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-center">
            <p className="text-xs text-[#6E4B53]">رقم الطلب</p>
            <p className="text-base font-extrabold text-[#6D1A2B] tracking-wider">
              {bookingCode}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4 space-y-2.5">
            <h3 className="font-bold text-[#6D1A2B] text-sm border-b border-[#E5D8C5] pb-2">
              تفاصيل الطالب
            </h3>
            <p className="text-sm">
              <span className="text-[#6E4B53]">الاسم الكامل: </span>
              <strong>{studentData.fullName}</strong>
            </p>
            <p className="text-sm">
              <span className="text-[#6E4B53]">الرقم الوطني / الهوية: </span>
              <strong>{studentData.nationalId}</strong>
            </p>
            <p className="text-sm">
              <span className="text-[#6E4B53]">رقم الهاتف: </span>
              <strong dir="ltr">{studentData.phone}</strong>
            </p>
            <p className="text-sm">
              <span className="text-[#6E4B53]">فئة الرخصة: </span>
              <strong>{studentData.licenseCategory}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4 space-y-2.5">
            <h3 className="font-bold text-[#6D1A2B] text-sm border-b border-[#E5D8C5] pb-2">
              الموعد المحدد تلقائياً من النظام
            </h3>
            <p className="text-sm">
              <span className="text-[#6E4B53]">اليوم: </span>
              <strong>{assignedSlot.examDay}</strong>
            </p>
            <p className="text-sm">
              <span className="text-[#6E4B53]">التاريخ: </span>
              <strong>{assignedSlot.examDate}</strong>
            </p>
            <p className="text-sm">
              <span className="text-[#6E4B53]">الوقت: </span>
              <strong>{assignedSlot.examTime}</strong>
            </p>
            {studentData.notes && (
              <p className="text-sm">
                <span className="text-[#6E4B53]">ملاحظات: </span>
                <span>{studentData.notes}</span>
              </p>
            )}
          </div>
        </div>

        {idCardPreview && (
          <div className="rounded-xl bg-[#FAF6F0] border border-[#E2D3BE] p-4 space-y-3">
            <h3 className="font-bold text-[#6D1A2B] text-sm">
              صورة الهوية المرفقة
            </h3>
            <img
              src={idCardPreview}
              alt="صورة الهوية الشخصية"
              className="max-h-56 rounded-xl border border-[#DECDB6] object-contain bg-white p-1"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="px-5 py-2.5 rounded-xl text-sm font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
          >
            تعديل البيانات
          </button>

          <Link
            href="/Tareqi"
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition"
          >
            العودة إلى منصة طريقي
          </Link>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMessage && (
        <div className="rounded-xl bg-[#6D1A2B] text-[#FAF6F0] px-4 py-3 text-sm font-semibold">
          {errorMessage}
        </div>
      )}

      {/* القسم الأول: الموعد المحدد تلقائياً من النظام */}
      <section className="rounded-2xl bg-[#F3ECE0] border-2 border-[#6D1A2B]/30 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#DECDB6] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#6D1A2B] text-[#FAF6F0] text-sm font-bold">
              1
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-[#6D1A2B]">
                الموعد المحدد لك تلقائياً
              </h2>
              <p className="text-xs text-[#5C3A42]">
                تم حجز أقرب موعد متاح في جدول الاختبارات
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAssignAnotherSlot}
            className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[#6D1A2B] text-[#6D1A2B] bg-[#FAF6F0] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer self-start sm:self-center"
          >
            تعيين موعد تلقائي آخر
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#FAF6F0] border border-[#DECDB6] p-4 text-center space-y-1">
            <span className="text-xs font-semibold text-[#6E4B53]">اليوم</span>
            <p className="text-lg font-extrabold text-[#6D1A2B]">
              {assignedSlot.examDay || "جاري التحديد..."}
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF6F0] border border-[#DECDB6] p-4 text-center space-y-1">
            <span className="text-xs font-semibold text-[#6E4B53]">التاريخ</span>
            <p className="text-lg font-extrabold text-[#6D1A2B]" dir="ltr">
              {assignedSlot.examDate || "جاري التحديد..."}
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF6F0] border border-[#DECDB6] p-4 text-center space-y-1">
            <span className="text-xs font-semibold text-[#6E4B53]">الوقت</span>
            <p className="text-lg font-extrabold text-[#6D1A2B]">
              {assignedSlot.examTime || "جاري التحديد..."}
            </p>
          </div>
        </div>
      </section>

      {/* القسم الثاني: تفاصيل الطالب */}
      <section className="rounded-2xl bg-[#F3ECE0]/85 border border-[#E2D3BE] p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#DECDB6] pb-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#6D1A2B] text-[#FAF6F0] text-sm font-bold">
            2
          </span>
          <h2 className="text-lg font-extrabold text-[#6D1A2B]">
            تفاصيل الطالب
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-sm font-bold text-[#3B1E25]"
            >
              الاسم الثلاثي الكامل *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={studentData.fullName}
              onChange={handleInputChange}
              placeholder="مثال: أحمد محمد العلي"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-sm focus:outline-none focus:border-[#6D1A2B]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="nationalId"
              className="block text-sm font-bold text-[#3B1E25]"
            >
              الرقم الوطني / رقم الهوية *
            </label>
            <input
              id="nationalId"
              name="nationalId"
              type="text"
              required
              value={studentData.nationalId}
              onChange={handleInputChange}
              placeholder="أدخل رقم الهوية الشخصية"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-sm focus:outline-none focus:border-[#6D1A2B]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-sm font-bold text-[#3B1E25]"
            >
              رقم الهاتف للتواصل *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={studentData.phone}
              onChange={handleInputChange}
              placeholder="09XXXXXXXX"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-sm text-right focus:outline-none focus:border-[#6D1A2B]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="licenseCategory"
              className="block text-sm font-bold text-[#3B1E25]"
            >
              فئة شهادة القيادة *
            </label>
            <select
              id="licenseCategory"
              name="licenseCategory"
              value={studentData.licenseCategory}
              onChange={handleInputChange}
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-sm focus:outline-none focus:border-[#6D1A2B]"
            >
              {licenseCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* القسم الثالث: صورة الهوية وملاحظات */}
      <section className="rounded-2xl bg-[#F3ECE0]/85 border border-[#E2D3BE] p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#DECDB6] pb-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#6D1A2B] text-[#FAF6F0] text-sm font-bold">
            3
          </span>
          <h2 className="text-lg font-extrabold text-[#6D1A2B]">
            صورة الهوية الشخصية
          </h2>
        </div>

        <div className="space-y-3">
          <label
            htmlFor="idCardUpload"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#6D1A2B]/45 bg-[#FAF6F0] p-6 text-center cursor-pointer hover:border-[#6D1A2B] transition"
          >
            <span className="text-sm font-bold text-[#6D1A2B]">
              {idCardFile
                ? `تم اختيار الملف: ${idCardFile.name}`
                : "اضغط هنا لاختيار صورة الهوية الشخصية"}
            </span>
            <span className="text-xs text-[#6E4B53] mt-1">
              يدعم صيغ JPG و PNG و WEBP بحد أقصى 5 ميغابايت
            </span>
            <input
              id="idCardUpload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          {idCardPreview && (
            <div className="rounded-xl bg-[#FAF6F0] border border-[#DECDB6] p-3 flex flex-col sm:flex-row items-center justify-between gap-4">
              <img
                src={idCardPreview}
                alt="معاينة صورة الهوية"
                className="max-h-40 rounded-lg border border-[#E2D3BE] object-contain bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  setIdCardFile(null);
                  setIdCardPreview(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-[#6D1A2B] text-[#6D1A2B] hover:bg-[#6D1A2B] hover:text-[#FAF6F0] transition cursor-pointer"
              >
                حذف الصورة
              </button>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="notes"
            className="block text-sm font-bold text-[#3B1E25]"
          >
            ملاحظات إضافية (اختياري)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={studentData.notes}
            onChange={handleInputChange}
            placeholder="أي ملاحظة إضافية متعلقة بالامتحان..."
            className="w-full rounded-xl bg-[#FAF6F0] border border-[#DECDB6] px-4 py-2.5 text-sm focus:outline-none focus:border-[#6D1A2B]"
          />
        </div>
      </section>

      <div className="flex items-center justify-end">
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#6D1A2B] text-[#FAF6F0] font-bold text-base hover:bg-[#52121F] transition shadow-sm cursor-pointer"
        >
          تأكيد الموعد المحدد وإرسال الطلب
        </button>
      </div>
    </form>
  );
}