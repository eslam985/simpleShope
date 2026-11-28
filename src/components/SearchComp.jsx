import { Search } from "lucide-react";

const SearchComp = ({ handleSearch, text }) => {
  return (
    <div className="relative">
      <input
        value={text}
        onChange={(e) => handleSearch(e.target.value)}
        type="search"
        placeholder="بحث..."
        id="search"
        className="max-w-25 rounded-full border border-[#0088ff] py-1 pr-6 text-white outline-none md:max-w-40 md:pr-9 md:pl-3"
      />
      <Search className="pointer-events-none absolute top-1/2 right-1 h-5 w-5 -translate-y-1/2 text-[#0088ff] md:right-3" />
    </div>
  );
};

export default SearchComp;
