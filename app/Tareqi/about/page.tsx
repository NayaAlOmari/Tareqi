import React from "react";
import Link from "next/link";

const PILLARS = [
  {
    number: "{1}",
    title: "رسالتنا",
    text: "بناء سائقين واعين ومتمكنين يجمعون بين المهارة العملية و النظرية، الهدوء خلف المقود، والالتزام بقواعد السلامة المرورية.",
  },
  {
    number: "{2}",
    title: "منهجية التدريب",
    text: "نبدأ بالأساسيات والتحكم بالمركبة في مساحات مناسبة، ثم ننتقل تدريجياً إلى الزحام، التقاطعات، والاصطفاف بأسلوب تطبيقي واضح.",
  },
  {
    number: "{3}",
    title:"اكتساب خبرة" ,
    text: " سهولة في متابعة الحصص المنجزة والقادمة، وتقييم حقيقي يساعدك على اختيار المدرب الأنسب.",
  },
];

const LEARNING_STEPS = [
  "اختيار الباقة المناسبة (ناقل يدوي أو أوتوماتيك) والاطلاع على الأسعار.",
  "تحديد الموقع والتوقيت المناسب لحصصك التدريبية.",
  "تطبيق الدروس العملية مع المدرب.",
  "اجتياز الفحص النظري من أجل تحديد الفحص العملي",

];

export default function AboutTariqiPage() {
  return (
    <main dir="rtl" className="max-w-5xl mx-auto px-6 py-10 md:py-14 space-y-12">
      {/* مقدمة صفحة عن المشروع */}
      <section className="bg-[#F3E8D8] border border-[#DFCCB4] rounded-3xl p-8 md:p-12 space-y-5">
        <span className="inline-block bg-[#6D1A2B] text-[#FAF6F0] text-xs font-extrabold px-3.5 py-1.5 rounded-full">
          عن مشروع طريقي
        </span>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#2C1E14] leading-tight">
          رؤية واضحة لتعليم قيادة السيارات بأسلوب حديث ومنظم
        </h1>

        <p className="text-sm md:text-base text-[#4A3525] leading-relaxed">
          جاء مشروع <strong className="text-[#2C1E14]">طريقي (TARIQI DRIVE)</strong> لتسهيل تجربة
          تعلّم القيادة والدروس العملية للمتدربين الجدد ومن يرغبون في تحسين مستواهم، من خلال تنظيم
          المواعيد، وضوح المسارات التعليمية، والتركيز على الثقة والسلامة على الطريق.
        </p>
      </section>

      {/* الركائز الأساسية */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-3xl p-6 space-y-3"
          >
            <span className="text-2xl font-extrabold text-[#6D1A2B]">{pillar.number}</span>
            <h2 className="text-xl font-extrabold text-[#2C1E14]">{pillar.title}</h2>
            <p className="text-sm text-[#4A3525] leading-relaxed">{pillar.text}</p>
          </div>
        ))}
      </section>

      {/* كيف تسير رحلة المتدرب */}
      <section className="bg-[#FAF6F0] border border-[#E6D7C3] rounded-3xl p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-[#2C1E14]">كيف تسير رحلة المتدرب معنا؟</h2>
          <p className="text-sm text-[#5D4037]">
            مراحل بسيطة وواضحة من لحظة التسجيل وحتى إتمام الحصص العملية.
          </p>
        </div>

        <ol className="space-y-3.5">
          {LEARNING_STEPS.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3.5 bg-[#F3E8D8]/70 border border-[#E6D7C3] rounded-2xl p-4"
            >
              <span className="w-7 h-7 rounded-full bg-[#6D1A2B] text-[#FAF6F0] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {index + 1}
              </span>
              <span className="text-sm font-bold text-[#2C1E14] leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
          
  href="/Tareqi/Price"
  className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl text-sm font-extrabold bg-[#6D1A2B] text-[#FAF6F0] hover:bg-[#52121F] transition shadow-sm"
>
  تعرف على الأسعار ←
          </Link>
          <Link
            href="/Tareqi/instructors"
            className="bg-[#F3E8D8] hover:bg-[#E8D8C4] text-[#2C1E14] border border-[#D7C0A3] px-5 py-3 rounded-xl text-sm font-extrabold transition"
          >تعرّف على الأساتذة 
          </Link>
         


        </div>
      </section>
    </main>
  );
}