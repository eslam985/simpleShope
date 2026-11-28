import { ShoppingBag, ArrowRight } from "lucide-react";
import { NavLink } from "react-router";

const EmptyCart = () => {
  return (
    <>
      <div className="mt-10 flex flex-col items-center justify-center gap-5 rounded-2xl border border-[#003462] bg-[#012748] p-10 text-center shadow-lg">
        <div className="rounded-full bg-[#001425] p-5 text-[#0088ff]">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-bold text-white">
          سلة المشتريات فارغة حالياً
        </h2>
        <p className="max-w-md text-sm text-gray-400">
          لم تقم بإضافة أي منتجات إلى السلة بعد. تصفح المنتجات وأضف ما يعجبك!
        </p>
        <NavLink
          to="/"
          className="mt-2 flex items-center gap-2 rounded-full bg-[#0088ff] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0088ff]/80"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة للتسوق</span>
        </NavLink>
      </div>
    </>
  );
};

export default EmptyCart;
