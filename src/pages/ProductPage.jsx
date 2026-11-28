import { NavLink, useParams } from "react-router";
import ProductItem from "../components/ProductItem";
import useShop from "../hooks/useShop";

const ProductPage = () => {
  const { findItemById } = useShop();
  const params = useParams();
  const product = findItemById(params.id);
  return (
    <>
      {!product && (
        <div className="mx-auto my-auto flex max-w-4xl flex-col items-center gap-12 rounded-xl bg-[#001b32] p-6 md:p-12">
          <p className="text-center text-3xl text-white/70">
            قد يكون تم حذف هذا المنتج مؤخرا !
          </p>
          <NavLink
            to="/"
            className="max-w-40 cursor-pointer rounded-full border border-[#005cad] bg-[#014a8a] p-3 text-center text-xs text-white shadow md:text-base md:hover:bg-[#014a8a9e]"
          >
            الذهاب الي الرئيسية
          </NavLink>
        </div>
      )}

      {product && (
        <div className="flex w-full flex-1 justify-center px-3 py-8">
          <ProductItem product={product} />
        </div>
      )}
    </>
  );
};

export default ProductPage;
