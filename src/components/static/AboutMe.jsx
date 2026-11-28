import { NavLink } from "react-router";
import { Code2, Layers, ShoppingBag, ArrowRight } from "lucide-react";

function AboutMe() {
  return (
    <div dir="rtl" className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-6 flex items-center justify-center">
      <div className="bg-[#012748] border border-[#003462] rounded-2xl p-6 md:p-10 shadow-xl w-full flex flex-col gap-6">
        {/* العنوان والوصف */}
        <div className="border-b border-[#003462] pb-5 flex flex-col gap-3">
          <span className="bg-[#001425] text-[#00aeff] text-xs font-semibold px-3 py-1 rounded-full w-fit border border-[#003462]">
            تطبيق متجر إلكتروني تفاعلي
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            عن هذا المشروع
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            تم بناء هذا التطبيق كمشروع عملي متكامل لتطبيق المفاهيم الأساسية والمتقدمة في{" "}
            <strong className="text-[#00aeff]">React</strong>، مع التركيز على تنظيم الكود،
            وفصل المسؤوليات، وبناء تجربة مستخدم سلسة وسريعة الاستجابة.
          </p>
        </div>

        {/* أبرز المميزات والتقنيات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#001425] border border-[#003462] p-4 rounded-xl flex flex-col gap-2">
            <Layers className="w-6 h-6 text-[#0088ff]" />
            <h3 className="text-white font-bold text-base">معمارية نظيفة</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              إدارة الحالة المركزية باستخدام Context API مع Custom Hook مخصص لتسهيل مشاركة البيانات.
            </p>
          </div>

          <div className="bg-[#001425] border border-[#003462] p-4 rounded-xl flex flex-col gap-2">
            <ShoppingBag className="w-6 h-6 text-green-400" />
            <h3 className="text-white font-bold text-base">سلة مشتريات ذكية</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              تتبع الكميات والإجمالي لحظياً مع مزامنة تلقائية عند تعديل أسعار المنتجات أو حذفها.
            </p>
          </div>

          <div className="bg-[#001425] border border-[#003462] p-4 rounded-xl flex flex-col gap-2">
            <Code2 className="w-6 h-6 text-amber-400" />
            <h3 className="text-white font-bold text-base">تقنيات حديثة</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              مبني باستخدام React 19 و React Router للتنقل السلس و Tailwind CSS للتصميم المتجاوب.
            </p>
          </div>
        </div>

        {/* زر العودة */}
        <div className="pt-2 flex justify-end">
          <NavLink
            to="/"
            className="flex items-center gap-2 bg-[#0088ff] hover:bg-[#0088ff]/80 text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors shadow-md"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى المتجر</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
