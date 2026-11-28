import useShop from "../hooks/useShop";

const NotSearchResult = () => {
  const { handleReasetSerach } = useShop();
  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <p className="mx-auto text-2xl text-white">لا يوجد منتجات حاليا </p>
        <button
          onClick={handleReasetSerach}
          className="max-w-40 cursor-pointer rounded-full bg-[#0088ff] px-3 py-2 text-white md:hover:bg-[#0088ffa0]"
        >
          Load Data
        </button>
      </div>
    </>
  );
};

export default NotSearchResult;
