import useShop from "../../hooks/useShop";

import NotSearchResult from "../NotSearchResult";
import ProductItem from "../ProductItem";

function ProductsList() {
  const { filteredProducts } = useShop();

  return (
    <div
      className={
        filteredProducts.length > 0
          ? "grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-7 p-2 md:p-4"
          : "mt-[15%] flex items-center justify-center p-4"
      }
    >
      {filteredProducts.length === 0 && <NotSearchResult />}

      {filteredProducts.length > 0 &&
        filteredProducts.map((product) => (
          <ProductItem product={product} key={product.id} />
        ))}
    </div>
  );
}

export default ProductsList;
