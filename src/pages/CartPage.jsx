import Cart from "../components/cart/Cart";
import EmptyCart from "../components/cart/EmptyCart";
import useShop from "../hooks/useShop";

const CartPage = () => {
  const { fullCart } = useShop();
  return (
    <div dir="rtl" className="mx-auto w-full max-w-5xl flex-1 px-2 md:p-6">
      {/* حالة السلة الفارغة */}
      {fullCart.length === 0 && <EmptyCart />}

      {/* حالة وجود منتجات في السلة */}
      {fullCart.length > 0 && <Cart />}
    </div>
  );
};

export default CartPage;
