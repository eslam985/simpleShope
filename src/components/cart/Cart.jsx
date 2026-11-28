import useShop from "../../hooks/useShop";

import { Minus, Plus, Trash2 } from "lucide-react";
import { NavLink } from "react-router";

const Cart = () => {
  const {
    fullCart,
    cartCount,
    handleDeleteCartItem,
    totalPriceCart,
    handleMinusItemCart,
    handlePlusItemCart,
    handleCheckout,
  } = useShop();
  return (
    <>
      <div className="flex flex-col gap-6">
        {/* رأس الصفحة */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#003462] pb-4">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-white">
            <span>سلة المشتريات</span>
            <span className="rounded-full bg-[#003462] px-3 py-1 text-sm text-[#00aeff]">
              {cartCount} {cartCount === 1 ? "منتج" : "منتجات"}
            </span>
          </h1>

          <NavLink
            to="/"
            className="flex items-center gap-1 text-sm text-[#00aeff] hover:underline"
          >
            <span>متابعة التسوق</span>
          </NavLink>
        </div>

        {/* قائمة المنتجات في السلة */}
        <div className="flex flex-col gap-4">
          {fullCart.map((c) => (
            <div
              key={c.id}
              className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#003462] bg-[#012748] p-4 shadow-sm sm:flex-row sm:items-center"
            >
              {/* بيانات المنتج */}
              <div className="flex flex-1 flex-col gap-1">
                <h3 className="text-lg font-bold text-white">{c.title}</h3>
                <p className="line-clamp-1 text-xs text-gray-400">
                  {c.desc || "لا يوجد وصف"}
                </p>
                <span className="mt-1 text-sm font-medium text-gray-300">
                  سعر القطعة:{" "}
                  <strong className="text-white">{c.price} ج.م</strong>
                </span>
              </div>

              {/* أزرار التحكم بالكمية */}
              <div className="flex items-center gap-3 rounded-full border border-[#003462] bg-[#001425] px-3 py-1.5">
                <button
                  onClick={() => handlePlusItemCart(c.id)}
                  type="button"
                  className="cursor-pointer text-gray-300 transition-colors hover:text-green-400"
                >
                  <Plus className="h-4 w-4" />
                </button>

                <span className="min-w-[20px] text-center text-sm font-bold text-white">
                  {c.quantity}
                </span>

                <button
                  onClick={() => handleMinusItemCart(c.id)}
                  type="button"
                  className="cursor-pointer text-gray-300 transition-colors hover:text-amber-400"
                >
                  <Minus className="h-4 w-4" />
                </button>
              </div>

              {/* الإجمالي الفرعي للمنتج + زر الحذف */}
              <div className="flex w-full items-center justify-between gap-4 border-t border-[#003462] pt-3 sm:w-auto sm:justify-end sm:border-t-0 sm:pt-0">
                <span className="rounded-full bg-[#001425] px-4 py-1.5 text-sm font-bold text-green-500">
                  {c.price * c.quantity} ج.م
                </span>

                <button
                  onClick={() => handleDeleteCartItem(c.id)}
                  type="button"
                  className="cursor-pointer rounded-full p-2 text-gray-400 transition-colors hover:bg-[#001425] hover:text-red-500"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ملخص السلة والإجمالي الكلي */}
        <div className="mt-2 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#003462] bg-[#012748] p-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-300">الإجمالي الكلي:</span>
            <span className="text-2xl font-bold text-green-400">
              {totalPriceCart} ج.م
            </span>
          </div>

          <button
            onClick={handleCheckout}
            type="button"
            className="w-full cursor-pointer rounded-full bg-[#0088ff] px-8 py-3 font-medium text-white shadow-md transition-colors hover:bg-[#0088ff]/80 sm:w-auto"
          >
            إتمام الطلب
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
