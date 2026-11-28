// fundamentals/src/context/ShopProvider.jsx
import ShopContext from "./ShopContext";
import { useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import {
  cleanStr,
  saveToStorage,
  createId,
  getInitialProducts,
  getInitialCart,
} from "../utils/globalUtils";
const ShopProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState(getInitialProducts);
  const [isOpenModel, setIsOpenModel] = useState(false);
  const [isEditMode, SetEditMode] = useState(null);
  const [titleVal, setTitleVal] = useState("");
  const [priceVal, setPriceVal] = useState("");
  const [descVal, setDescVal] = useState("");
  const [text, setText] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [msg, setMsg] = useState(null);
  // save data in localStorge
  useEffect(() => {
    saveToStorage("products", products);
  }, [products]);

  const query = cleanStr(text);

  const findItemById = (id) => products.find((product) => product.id === id);
  const handleModel = (IsOpenModel = false) => resetFormState(IsOpenModel);
  const handleSearch = (rowSearch) => setText(() => rowSearch);
  const handleReasetSerach = () => setText("");

  const filteredProducts = products.filter(
    (product) =>
      cleanStr(product.title).includes(query) ||
      cleanStr(product.desc).includes(query),
  );

  const resetFormState = (IsOpenModel = false) => {
    setTitleVal("");
    setDescVal("");
    setPriceVal("");
    SetEditMode(null);
    setIsOpenModel(IsOpenModel);
  };
  const goToPath = (Path) => {
    if (!Path) return;

    setTimeout(() => {
      if (location.pathname !== Path) {
        navigate(Path);
      }
    }, 1000);
  };

  const handleSubmitAdd = (event) => {
    event.preventDefault();
    const title = titleVal.trim();
    if (!title) return alert("الاسم مطلوب!");

    const id = !isEditMode ? createId() : isEditMode.id;

    const payload = {
      id,
      title,
      price: Number(priceVal),
      desc: descVal?.trim(),
    };

    let targetProducts;
    if (!isEditMode) {
      targetProducts = [...products, payload];
      setMsg(`تم اضافة المنتج ${title} بنجاح`);
    } else {
      targetProducts = products.map((product) =>
        product.id !== isEditMode.id ? product : payload,
      );
      setMsg(`تم تعديل المنتج ${title} بنجاح`);
    }
    setProducts(targetProducts);

    resetFormState(false);
    goToPath("/");
    setIsSuccess(true);
  };

  const handleDeleteItem = (id) => {
    if (id === undefined || id === null) return;

    const confirm = window.confirm("هل انت متأكد من حذف هذا الايتم ؟ّ");
    if (!confirm) return;

    const fiterItems = products.filter((product) => product.id !== id);
    handleDeleteCartItem(id);
    setProducts(fiterItems);
    goToPath("/");
    setIsSuccess(true);
    setMsg("تم حذف المنتج بنجاح");
  };

  // handele Edite
  const handleSetEditMode = (product) => {
    if (!product) return;

    SetEditMode(product);
    setTitleVal(product.title);
    setPriceVal(product.price);
    setDescVal(product.desc);
    setIsOpenModel(true);
  };

  // Cart
  const [cart, setCart] = useState(getInitialCart);

  const handleCheckout = () => {
    const msg = "هل تريد تأكيد وإتمام الطلب بقيمة " + totalPriceCart + " ج.م؟";
    const confirm = window.confirm(msg);
    if (!confirm) return;
    setIsSuccess(true);
    setMsg("✅ تم اتمام عملية الشراء بنجاح");

    setCart([]);
  };

  const fullCart = cart
    .map(({ id, quantity }) => {
      const result = findItemById(id);
      if (!result) return null;
      return { ...result, quantity };
    })
    .filter(Boolean);

  const cartCount = fullCart?.length;
  const totalPriceCart = fullCart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const handleEditItemCart = (targetOperation = false, id) => {
    const editItem = cart.map((item) => {
      if (item.id !== id) return item;

      const quantity = targetOperation ? item.quantity + 1 : item.quantity - 1;

      const updatedItem = {
        ...item,
        quantity,
      };

      return updatedItem;
    });

    return editItem;
  };

  const handleSetCart = (id) => {
    if (!id) return;

    const indexItem = cart.findIndex((c) => c.id === id);

    const item = indexItem !== -1 ? cart[indexItem] : findItemById(id);

    if (!item) return;

    if (indexItem === -1) {
      const currItem = {
        id,
        quantity: 1,
      };

      const newItem = [...cart, currItem];
      setCart(newItem);
      setMsg("تم اضافة المنتج في السلة بنجاح");
    } else {
      const editItem = handleEditItemCart(true, id);
      setCart(editItem);
      setMsg("تم زيادة كمية المنتج في السلة");
    }
    setIsSuccess(true);
  };

  const handleDeleteCartItem = (id) => {
    if (!id) return;

    const newCart = cart.filter((c) => c.id !== id);

    setCart(newCart);
    setIsSuccess(true);
    setMsg("تم حذف المنتج من السلة بنجاح");
  };

  const handlePlusItemCart = (id) => handleSetCart(id);

  const handleMinusItemCart = (id) => {
    if (!id) return;

    const indexItem = cart.findIndex((c) => c.id === id);
    if (indexItem === -1) return;

    const targetItem = cart[indexItem];
    const { quantity: q } = targetItem;
    const quantity = q - 1;

    if (quantity < 1) {
      handleDeleteCartItem(id);
    } else {
      const editItem = handleEditItemCart(false, id);
      setCart(editItem);
    }
  };

  useEffect(() => {
    saveToStorage("cart", cart);
  }, [cart]);

  return (
    <ShopContext.Provider
      value={{
        isOpenModel,
        handleSearch,
        text,
        handleModel,
        cartCount,
        titleVal,
        setTitleVal,
        priceVal,
        setPriceVal,
        descVal,
        setDescVal,
        isEditMode,
        handleSubmitAdd,
        handleDeleteItem,
        handleSetEditMode,
        handleSetCart,
        handleReasetSerach,
        filteredProducts,
        fullCart,
        handleDeleteCartItem,
        totalPriceCart,
        handleMinusItemCart,
        handlePlusItemCart,
        findItemById,
        handleCheckout,
        msg,
        isSuccess,
        setIsSuccess,
        setMsg,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopProvider;
