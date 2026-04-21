import { Search } from "lucide-react";

import { type NavbarProps } from "../App";

function SearchBarr({ search, setSearch, onSearch }: NavbarProps) {
  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    onSearch(search);
  }
  return (
    <>
      <form onSubmit={handleSearch} className="flex items-center" action="">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-md px-3 h-11 border-l bg-[#396687]/65 inline-md border-slate-500 rounded-l-3xl outline-[#396687]/45 "
          type="search"
          placeholder="Search..."
        />
        <button
          type="submit"
          className="border-r border-bs-slate-500 bg-amber-400 h-11 rounded-r-3xl  px-3 hover:translate-y-0.5 hover:bg-amber-200 transition-all duration-150 cursor-pointer"
        >
          <Search size={24} />
        </button>
      </form>
    </>
  );
}

export default SearchBarr;
