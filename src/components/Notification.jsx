import { useEffect } from "react";
import useShop from "../hooks/useShop";

const Notification = () => {
  const { msg, isSuccess, setIsSuccess, setMsg } = useShop();

  useEffect(() => {
    if (!isSuccess || !msg) return;

    const timeId = setTimeout(() => {
      setIsSuccess(false);
      setMsg(null);
    }, 3000);

    return () => clearTimeout(timeId);
  }, [msg, isSuccess, setIsSuccess, setMsg]);

  if (!isSuccess || !msg) return null;
  return (
    <>
      <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-green-500 px-3 py-4 text-xl font-bold text-[#001425] shadow-lg">
        {msg}
      </div>
    </>
  );
};

export default Notification;
