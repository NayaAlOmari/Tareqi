"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkItem {
  href: string;
  label: string;
  icon: string;
  matchPrefix?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: "/Tareqi", label: "الرئيسية", icon: "home" },
  { href: "/Tareqi/about", label: "عن المشروع", icon: "info" },
  { href: "/Tareqi/DrivingSchools", label: "مدارس السواقة", icon: "school" },
  { href: "/Tareqi/Instructors", label: "الأساتذة والتقييم", icon: "users" },
  { href: "/Tareqi/InstructorsId", label: "التعريف بالأساتذة", icon: "profile",matchPrefix: "/Tareqi/Instructors/", },
  {href: "/Tareqi/PracticalAttendance",label: "صفحة الغياب",icon: "attendance", },
  { href: "/Tareqi/Signs", label: "إشارات المرور", icon: "sign" },
  { href: "/Tareqi/Price", label: "الأسعار", icon: "tag" },
  { href: "/Tareqi/Questions", label: "الاسئلة النظري", icon: "questions" },
  { href: "/Tareqi/PracticalExam", label: "الفحص العملي", icon: "practical" },
  { href: "/Tareqi/StudentProfile", label: "بيانات الطالب", icon: "student" },
  {href: "/Tareqi/MedicalExam", label: "الفحص الطبي",icon:"Medical"},
  { href: "/Tareqi/VehicleBlueprint", label: "أقسام المركبات", icon: "blueprint" },
  {href: "/Tareqi/Admin"  , label: "الأدمن" , icon: "admin"},
    {href: "/Tareqi/Mechanics"  , label: "الآلات" , icon: "mechanics"},
];

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const cls = `w-4 h-4 shrink-0 ${active ? "text-[#FAF6F0]" : "text-[#6D1A2B]"}`;

  switch (name) {
    case "home":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
        </svg>
      );
    case "info":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M12 16v-4m0-4h.01" />
        </svg>
      );
    case "school":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-6 9 6-9 6-9-6z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </svg>
      );
    case "users":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1m14-10a4 4 0 11-8 0 4 4 0 018 0zm4 10v-1a3 3 0 00-2.25-2.9" />
        </svg>
      );
    case "profile":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="11" r="2" />
          <path strokeLinecap="round" d="M6.5 16.5a3 3 0 015 0M14 9h4m-4 4h4" />
        </svg>
      );
    case "attendance":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "sign":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l9 9-9 9-9-9 9-9z" />
          <path strokeLinecap="round" d="M12 9v6m-3-3h6" />
        </svg>
      );
    case "questions":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 9a3.5 3.5 0 116.3 2.1c-.9 1.2-2.3 1.7-2.8 3.4M12 18h.01" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case "practical":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.5" />
          <path strokeLinecap="round" d="M12 14.5V21M9.5 11.5L3.5 9.5M14.5 11.5l6-2" />
        </svg>
      );
    case "student":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M3 11l9 9 8-8-9-9H3v8z" />
        </svg>
      );
  }
}

export function TariqiCarLogo({
  showSubtitle = true,
  compact = false,
}: {
  showSubtitle?: boolean;
  compact?: boolean;
}) {
  const rawId = useId();
  const gradientId = `logoCarGrad-${rawId.replace(/:/g, "")}`;

  return (
    <Link
      href="/Tareqi"
      aria-label="طريقي لتعليم القيادة والدروس العملية"
      className="flex items-center gap-2.5 group min-w-0"
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D1A2B] via-[#4A3525] to-[#2C1E14] p-1.5 shadow-sm flex items-center justify-center border border-[#D7C0A3]/40 group-hover:scale-105 transition shrink-0">
        <svg
          viewBox="0 0 64 40"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="6"
              y1="8"
              x2="58"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FAF6F0" />
              <stop offset="100%" stopColor="#E6D5BE" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="35" rx="24" ry="2.5" fill="#D7C0A3" opacity="0.55" />
          <path
            d="M11 26 C8.5 26 7 24.5 7.5 22 L9.5 16.5 C10.5 14 13 13 17.5 12.5 L24.5 7.5 C27.5 5.5 31 5 37.5 5 L44.5 5 C49.5 5 52.5 7 55 11.5 L60.5 13.5 C62.5 14.5 63.5 16.5 63.5 19.5 L63.5 23.5 C63.5 25 62 26 60 26 L11 26 Z"
            fill={`url(#${gradientId})`}
          />
          <path
            d="M25.5 8.5 C27.5 7.5 30 7.2 35.5 7.2 L35.5 13 L19.5 13 L25.5 8.5 Z"
            fill="#6D1A2B"
          />
          <path
            d="M37.5 7.2 L44 7.2 C47.5 7.2 49.5 8.2 51.5 12.5 L37.5 13 L37.5 7.2 Z"
            fill="#4A3525"
          />
          <path
            d="M13 19.5 L57 19.5"
            stroke="#6D1A2B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="19" cy="26.5" r="5.5" fill="#2C1E14" stroke="#FAF6F0" strokeWidth="1.5" />
          <circle cx="19" cy="26.5" r="2" fill="#D7C0A3" />
          <circle cx="48" cy="26.5" r="5.5" fill="#2C1E14" stroke="#FAF6F0" strokeWidth="1.5" />
          <circle cx="48" cy="26.5" r="2" fill="#D7C0A3" />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xl font-extrabold text-[#2C1E14] tracking-wide truncate">
              طريقي
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8] shrink-0">
              DRIVE
            </span>
          </div>
          {showSubtitle && (
            <p className="text-[11px] font-semibold text-[#6D1A2B] truncate">
              لتعليم القيادة والدروس العملية
            </p>
          )}
        </div>
      )}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (item: NavLinkItem) => {
    if (item.matchPrefix) {
      return pathname.startsWith(item.matchPrefix);
    }
    if (item.href === "/Tareqi") return pathname === "/Tareqi";
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-3 overflow-hidden">
      <div className="flex flex-col flex-1 min-h-0 space-y-2 overflow-hidden">
        {/* رأس الشريط الجانبي */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E6D7C3] shrink-0">
          <TariqiCarLogo showSubtitle={!collapsed} compact={collapsed} />

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "توسيع القائمة الجانبية" : "طي القائمة الجانبية"}
            className="hidden lg:flex p-1.5 rounded-lg bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] transition shrink-0"
          >
            <svg
              className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="إغلاق القائمة"
            className="lg:hidden p-1.5 rounded-lg bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] transition shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* روابط التنقل - بدون scroll */}
        <nav
          aria-label="القائمة الجانبية"
          className="flex flex-col flex-1 min-h-0 justify-between gap-0.5 overflow-hidden"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-2.5 px-3 py-1 rounded-xl text-[12.5px] font-bold transition overflow-hidden ${
                  active
                    ? "bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] text-[#FAF6F0] shadow-sm"
                    : "text-[#4A3525] hover:bg-[#F3E8D8] hover:text-[#6D1A2B]"
                } ${collapsed ? "justify-center px-2" : ""}`}
              >
                <NavIcon name={item.icon} active={active} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* أزرار الطالب وحجز الحصص */}
      <div className="pt-2 mt-1 border-t border-[#E6D7C3] space-y-1.5 shrink-0 overflow-hidden">
        <Link
          href="/Tareqi/Login"
          onClick={() => setMobileOpen(false)}
          title={collapsed ? "دخول الطالب" : undefined}
          className={`flex items-center justify-center gap-2 bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] px-3 py-1.5 rounded-xl text-[13px] font-bold transition overflow-hidden ${
            collapsed ? "px-2" : ""
          }`}
        >
          <svg className="w-4 h-4 text-[#6D1A2B] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4m-5-4l5-5-5-5m5 5H3" />
          </svg>
          {!collapsed && <span className="truncate">دخول الطالب</span>}
        </Link>

        <Link
          href="/Tareqi/Price"
          onClick={() => setMobileOpen(false)}
          title={collapsed ? "سجّل حصة" : undefined}
          className={`flex items-center justify-center gap-2 bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] hover:opacity-95 text-[#FAF6F0] px-3 py-1.5 rounded-xl text-[13px] font-bold transition shadow-sm overflow-hidden ${
            collapsed ? "px-2" : ""
          }`}
        >
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          {!collapsed && <span className="truncate">سجّل حصة</span>}
        </Link>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="shrink-0 overflow-hidden">
      {/* شريط علوي صغير للجوال فقط لفتح الـ Sidebar */}
      <div className="lg:hidden sticky top-0 z-40 w-screen bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E6D7C3] px-4 py-2.5 flex items-center justify-between">
        <TariqiCarLogo showSubtitle={false} />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="فتح القائمة الجانبية"
          className="p-2 rounded-xl bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar ثابت على الشاشات الكبيرة بدون scroll */}
      <aside
        className={`hidden lg:block fixed top-0 right-0 z-40 h-dvh overflow-hidden bg-[#FAF6F0] border-l border-[#E6D7C3] transition-all duration-200 ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Sidebar منبثق على الجوال بدون scroll */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex overflow-hidden">
          <div
            className="fixed inset-0 bg-[#2C1E14]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-dvh overflow-hidden bg-[#FAF6F0] border-l border-[#E6D7C3] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </div>
  );
}