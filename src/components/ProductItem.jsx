import { ShoppingCartPlus, SquarePen, Trash } from "lucide-react";
import { Link } from "react-router";
import useShop from "../hooks/useShop";

const ProductItem = ({ product }) => {
  const { handleDeleteItem, handleSetEditMode, handleSetCart } = useShop();
  const img = "https://placehold.co/300x150@2x.png";
  return (
    <>
      {product && (
        <div
          dir="rtl"
          className="flex min-w-[300px] flex-col justify-between rounded-lg border border-[#003462] bg-[#001b33] shadow-sm transition-shadow md:hover:shadow-md"
        >
          <div>
            <img
              src={img}
              alt={product.title}
              className="w-full rounded-t-lg object-cover"
            />

            <div className="flex flex-col gap-2 p-2">
              <Link
                to={`/product/${product.id}`}
                className="mb-2 cursor-pointer text-3xl font-bold text-[#18c1f9]"
              >
                {product.title}
              </Link>
              <p className="mb-4 line-clamp-2 text-sm wrap-break-word text-gray-300">
                {product.desc || "لا يوجد وصف حاليا."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 border-t border-[#003462] p-4">
            {/* right */}
            <div className="flex flex-1 items-center gap-2">
              <ShoppingCartPlus
                onClick={() => handleSetCart(product.id)}
                className="cursor-pointer text-white md:hover:text-green-500"
              />
              <button
                onClick={() => handleDeleteItem(product.id)}
                className="cursor-pointer rounded-full border border-red-500/10 px-3 py-2 text-xs text-white shadow md:text-base md:hover:text-red-600"
              >
                <Trash />
              </button>
              <button
                onClick={() => handleSetEditMode(product)}
                className="cursor-pointer rounded-full border border-red-500/10 px-3 py-2 text-xs text-white shadow md:text-base md:hover:text-blue-400"
              >
                <SquarePen />
              </button>
            </div>

            {/* left */}
            <span className="rounded-full bg-[#001425] px-4 py-2 text-base font-semibold text-green-500">
              {product.price} ج.م
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductItem;
