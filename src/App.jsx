import { Route, Routes } from "react-router";
import ShopProvider from "./context/ShopProvider";

import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import ItemModel from "./components/model/ItemModel";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import Notification from "./components/Notification";
import NotFoundPage from "./pages/errors/NotFoundPage";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ShopProvider>
        <Header />
        <Notification />
        <ItemModel />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </ShopProvider>
    </div>
  );
}

export default App;
