import { NavLink } from "react-router";
import { Code2, Layers, ShoppingBag, ArrowRight } from "lucide-react";

function AboutMe() {
  return (
    <div
      dir="rtl"
      className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center p-4 md:p-6"
    >
      <div className="flex w-full flex-col gap-6 rounded-2xl border border-[#003462] bg-[#012748] p-6 shadow-xl md:p-10">
        {/* العنوان والوصف */}
        <div className="flex flex-col gap-3 border-b border-[#003462] pb-5">
          <span className="w-fit rounded-full border border-[#003462] bg-[#001425] px-3 py-1 text-xs font-semibold text-[#00aeff]">
            تطبيق متجر إلكتروني تفاعلي
          </span>
          <h1 className="text-2xl font-bold text-white md:text-3xl">
            عن هذا المشروع
          </h1>
          <p className="text-sm leading-relaxed text-gray-300 md:text-base">
            تم بناء هذا التطبيق كمشروع عملي متكامل لتطبيق المفاهيم الأساسية
            والمتقدمة في <strong className="text-[#00aeff]">React</strong>، مع
            التركيز على تنظيم الكود، وفصل المسؤوليات، وبناء تجربة مستخدم سلسة
            وسريعة الاستجابة.
          </p>
        </div>

        {/* أبرز المميزات والتقنيات */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2 rounded-xl border border-[#003462] bg-[#001425] p-4">
            <Layers className="h-6 w-6 text-[#0088ff]" />
            <h3 className="text-base font-bold text-white">معمارية نظيفة</h3>
            <p className="text-xs leading-relaxed text-gray-400">
              إدارة الحالة المركزية باستخدام Context API مع Custom Hook مخصص
              لتسهيل مشاركة البيانات.
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-[#003462] bg-[#001425] p-4">
            <ShoppingBag className="h-6 w-6 text-green-400" />
            <h3 className="text-base font-bold text-white">سلة مشتريات ذكية</h3>
            <p className="text-xs leading-relaxed text-gray-400">
              تتبع الكميات والإجمالي لحظياً مع مزامنة تلقائية عند تعديل أسعار
              المنتجات أو حذفها.
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-[#003462] bg-[#001425] p-4">
            <Code2 className="h-6 w-6 text-amber-400" />
            <h3 className="text-base font-bold text-white">تقنيات حديثة</h3>
            <p className="text-xs leading-relaxed text-gray-400">
              مبني باستخدام React 19 و React Router للتنقل السلس و Tailwind CSS
              للتصميم المتجاوب.
            </p>
          </div>
        </div>

        {/* زر العودة */}
        <div className="flex justify-end pt-2">
          <NavLink
            to="/"
            className="flex items-center gap-2 rounded-full bg-[#0088ff] px-6 py-2.5 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#0088ff]/80"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة إلى المتجر</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
