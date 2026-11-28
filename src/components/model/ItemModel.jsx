import useShop from "../../hooks/useShop";

const FormModel = () => {
  const {
    titleVal,
    setTitleVal,
    priceVal,
    setPriceVal,
    descVal,
    setDescVal,
    handleModel,
    isEditMode,
    handleSubmitAdd,
    isOpenModel,
  } = useShop();
  return (
    <>
      {isOpenModel && (
        <div
          onClick={(e) => e.target === e.currentTarget && handleModel(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#003462] bg-[#012748] p-6 shadow-xl">
            <form
              dir="rtl"
              onSubmit={(e) => handleSubmitAdd(e)}
              className="flex flex-col gap-5 text-white"
            >
              {/* عنوان الفورم */}
              <div className="border-b border-[#003462] pb-3">
                <h2 className="text-xl font-bold text-white">
                  {!isEditMode ? " إضافة منتج جديد" : "تعديل بيانات المنتج"}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  أدخل بيانات المنتج لعرضه في القائمة
                </p>
              </div>

              {/* حقل اسم المنتج */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-gray-200"
                >
                  اسم المنتج
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  placeholder="مثال: لابتوب ديل..."
                  value={titleVal}
                  onChange={(e) => setTitleVal(e.target.value)}
                  className="rounded-xl border border-[#003462] bg-[#001425] px-4 py-2.5 text-sm text-white placeholder-gray-500 transition-colors outline-none focus:border-[#0088ff]"
                />
              </div>

              {/* حقل السعر */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="price"
                  className="text-sm font-medium text-gray-200"
                >
                  السعر (ج.م)
                </label>
                <input
                  id="price"
                  type="number"
                  min={1}
                  required
                  placeholder="مثال: 1500"
                  value={priceVal}
                  onChange={(e) => setPriceVal(e.target.value)}
                  className="rounded-xl border border-[#003462] bg-[#001425] px-4 py-2.5 text-sm text-white placeholder-gray-500 transition-colors outline-none focus:border-[#0088ff]"
                />
              </div>

              {/* حقل الوصف */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="desc"
                  className="text-sm font-medium text-gray-200"
                >
                  وصف المنتج
                </label>
                <textarea
                  id="desc"
                  name="desc"
                  rows="3"
                  placeholder="اكتب وصفاً مختصراً للمنتج..."
                  value={descVal}
                  onChange={(e) => setDescVal(e.target.value)}
                  className="resize-none rounded-xl border border-[#003462] bg-[#001425] px-4 py-2.5 text-sm text-white placeholder-gray-500 transition-colors outline-none focus:border-[#0088ff]"
                ></textarea>
              </div>

              {/* أزرار التحكم */}
              <div className="flex items-center justify-end gap-3 border-t border-[#003462] pt-3">
                <button
                  onClick={() => handleModel(false)}
                  type="button"
                  className="cursor-pointer rounded-full border border-[#003462] px-5 py-2 text-xs text-gray-300 transition-colors hover:bg-[#001425] hover:text-white md:text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#0088ff] px-6 py-2 text-xs font-medium text-white shadow-md transition-colors hover:bg-[#0088ff]/80 md:text-sm"
                >
                  حفظ المنتج
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FormModel;
