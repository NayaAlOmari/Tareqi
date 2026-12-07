"use client";

import React, { useState } from "react";


export default function StudentLoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedInUser(mode === "login" ? emailOrPhone : fullName || emailOrPhone);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF6F0] lg:pr-72">
      

      <main className="max-w-xl mx-auto px-6 py-14">
        <div className="bg-[#F3E8D8] border border-[#DFCCB4] rounded-3xl p-8 md:p-10 shadow-lg">
          <div className="flex gap-2 bg-[#FAF6F0] p-1.5 rounded-2xl border border-[#DFCCB4] mb-8">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setLoggedInUser(null);
              }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
                mode === "login" ? "bg-[#6D1A2B] text-[#FAF6F0]" : "text-[#4A3525]"
              }`}
            >
              تسجيل دخول طالب
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setLoggedInUser(null);
              }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-extrabold transition cursor-pointer ${
                mode === "register" ? "bg-[#6D1A2B] text-[#FAF6F0]" : "text-[#4A3525]"
              }`}
            >
              حساب طالب جديد
            </button>
          </div>

          {loggedInUser ? (
            <div className="bg-[#FAF6F0] border border-[#DFCCB4] rounded-2xl p-6 space-y-3">
              <span className="inline-block bg-[#6D1A2B] text-[#FAF6F0] text-xs font-bold px-3 py-1 rounded-full">
                تم الدخول بنجاح
              </span>
              <h2 className="text-xl font-extrabold text-[#2C1E14]">
                أهلاً بك في لوحة متدرب طريقي
              </h2>
              <p className="text-sm text-[#4A3525]">
                الحساب النشط: <strong>{loggedInUser}</strong>
              </p>
              <div className="bg-[#F3E8D8] p-4 rounded-xl text-xs text-[#2C1E14] space-y-1">
                <p>
                  • الحصص المنجزة: <strong>6 من 14 حصة</strong>
                </p>
                <p>
                  • الحصة القادمة: <strong>الأحد — 11:00 صباحاً (أوتوماتيك)</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLoggedInUser(null)}
                className="bg-[#4A3525] text-[#FAF6F0] text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                تسجيل الخروج
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h1 className="text-2xl font-extrabold text-[#2C1E14]">
                {mode === "login" ? "مرحباً بعودتك إلى طريقي" : "إنشاء حساب متدرب جديد"}
              </h1>
              <p className="text-sm text-[#5D4037]">
                {mode === "login"
                  ? "أدخل بياناتك لمتابعة مواعيد الحصص العملية والمدرب."
                  : "سجّل بياناتك لبدء حجز الحصص العملية واختيار المدرب."}
              </p>

              {mode === "register" && (
                <div>
                  <label className="block text-xs font-bold text-[#4A3525] mb-1">
                    الاسم الثلاثي
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: أحمد محمود"
                    className="w-full bg-[#FAF6F0] border border-[#D7C0A3] px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#6D1A2B]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#4A3525] mb-1">
                  البريد الإلكتروني أو رقم الهاتف
                </label>
                <input
                  type="text"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="student@tariqi.app أو 09xxxxxxxx"
                  className="w-full bg-[#FAF6F0] border border-[#D7C0A3] px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3525] mb-1">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAF6F0] border border-[#D7C0A3] px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#6D1A2B]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] hover:opacity-95 text-[#FAF6F0] font-extrabold py-3.5 rounded-2xl transition shadow-md cursor-pointer mt-2"
              >
                {mode === "login" ? "دخول" : "إنشاء الحساب"}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}