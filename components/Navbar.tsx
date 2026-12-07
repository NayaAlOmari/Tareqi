"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/Tareqi", label: "الرئيسية" },
  { href: "/Tareqi/about", label: "عن المشروع" },
  { href: "/Tareqi/DrivingSchools", label: "مدارس السواقة" },
  { href: "/Tareqi/Instructors", label: "تقييم الأساتذة" },
  { href: "/Tareqi/InstructorsId", label: "التعريف عن الأستاذ", matchPrefix: "/Tareqi/Instructors/",},
  { href: "/Tareqi/PracticalAttendance", label: "الغياب والحضور" },
  { href: "/Tareqi/Signs", label: "إشارات المرور" },
  { href: "/Tareqi/Price", label: "الأسعار" },
  { href: "/Tareqi/Questions", label: "الأسئلة" },
  { href: "/Tareqi/PracticalExam", label: "الفحص العملي" },
  { href: "/Tareqi/StudentProfile", label: "بيانات الطالب" },
  { href: "/Tareqi/MedicalExam", label: "الفحص الطبي" },
  { href: "/Tareqi/VehicleBlueprint", label: "أقسام المركبات" },
];

export function TariqiCarLogo({ showSubtitle = true }: { showSubtitle?: boolean }) {
  return (
    <Link href="/Tareqi" className="flex items-center gap-3 group shrink-0">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6D1A2B] via-[#4A3525] to-[#2C1E14] p-2 shadow-md flex items-center justify-center border border-[#D7C0A3]/40 group-hover:scale-105 transition">
        <svg viewBox="0 0 64 40" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoCarGrad" x1="6" y1="8" x2="58" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF6F0" />
              <stop offset="100%" stopColor="#E6D5BE" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="35" rx="24" ry="2.5" fill="#D7C0A3" opacity="0.55" />
          <path
            d="M11 26 C8.5 26 7 24.5 7.5 22 L9.5 16.5 C10.5 14 13 13 17.5 12.5 L24.5 7.5 C27.5 5.5 31 5 37.5 5 L44.5 5 C49.5 5 52.5 7 55 11.5 L60.5 13.5 C62.5 14.5 63.5 16.5 63.5 19.5 L63.5 23.5 C63.5 25 62 26 60 26 L11 26 Z"
            fill="url(#logoCarGrad)"
          />
          <path d="M25.5 8.5 C27.5 7.5 30 7.2 35.5 7.2 L35.5 13 L19.5 13 L25.5 8.5 Z" fill="#6D1A2B" />
          <path d="M37.5 7.2 L44 7.2 C47.5 7.2 49.5 8.2 51.5 12.5 L37.5 13 L37.5 7.2 Z" fill="#4A3525" />
          <path d="M13 19.5 L57 19.5" stroke="#6D1A2B" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="19" cy="26.5" r="5.5" fill="#2C1E14" stroke="#FAF6F0" strokeWidth="1.5" />
          <circle cx="19" cy="26.5" r="2" fill="#D7C0A3" />
          <circle cx="48" cy="26.5" r="5.5" fill="#2C1E14" stroke="#FAF6F0" strokeWidth="1.5" />
          <circle cx="48" cy="26.5" r="2" fill="#D7C0A3" />
        </svg>
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-2xl font-extrabold text-[#2C1E14] tracking-wide">طريقي</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F5E6E8] text-[#6D1A2B] border border-[#E0C2C8]">
            DRIVE
          </span>
        </div>
        {showSubtitle && (
          <p className="text-xs font-semibold text-[#6D1A2B]">
            لتعليم القيادة والدروس العملية
          </p>
        )}
      </div>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();

  const isItemActive = (item: NavItem) => {
    if (item.matchPrefix) {
      return pathname.startsWith(item.matchPrefix);
    }
    if (item.href === "/Tareqi") return pathname === "/Tareqi";
    return pathname === item.href;
  };

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E6D7C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <TariqiCarLogo />

        <nav
          aria-label="القائمة العلوية"
          className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-[#4A3525] flex-wrap"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap ${
                  active
                    ? "bg-[#6D1A2B] text-[#FAF6F0] font-extrabold shadow-xs"
                    : "hover:bg-[#F3ECE0] hover:text-[#6D1A2B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/Tareqi/Login"
            className="bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap"
          >
            دخول الطالب
          </Link>
          <Link
            href="/Tareqi/Price"
            className="bg-gradient-to-l from-[#6D1A2B] to-[#4A121E] hover:opacity-95 text-[#FAF6F0] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm whitespace-nowrap"
          >
            سجّل حصة
          </Link>
        </div>
      </div>
    </header>
  );
}