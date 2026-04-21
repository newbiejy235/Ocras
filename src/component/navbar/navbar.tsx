import Logo from "./logo";
import SearchBarr from "./search";
import Kategori from "./kategori";
import { type NavbarProps } from "../App";
import { ShoppingBag, CircleUser, BookHeadphones, Heart } from "lucide-react";

function Navbar({ search, setSearch, onSearch }: NavbarProps) {
  return (
    <div>
      <nav className="w-full h-28 flex items-center px-8 justify-between bg-[url('https://i.pinimg.com/736x/3f/39/06/3f3906d202286b4d43aae51c47d7a5b8.jpg')] bg-center ">
        <Logo />
        <div className="flex gap-x-10">
          <SearchBarr
            search={search}
            setSearch={setSearch}
            onSearch={onSearch}
          />

          <Kategori />
        </div>

        <div className="flex gap-x-5">
          <a href="">
            <CircleUser
              size={24}
              className="bg-white/35 backdrop-blur-md w-auto h-auto p-3 rounded-xl hover:bg-slate-50/20 cursor-pointer transition-all duration-150 hover:translate-y-0.5"
            />
          </a>
          <a href="">
            <Heart
              size={24}
              className="bg-white/35 backdrop-blur-md w-auto h-auto p-3 rounded-xl hover:bg-slate-50/20 cursor-pointer transition-all duration-150 hover:translate-y-0.5"
            />
          </a>
          <a href="">
            <BookHeadphones
              size={24}
              className="bg-white/35 backdrop-blur-md w-auto h-auto p-3 rounded-xl hover:bg-slate-50/20 cursor-pointer transition-all duration-150 hover:translate-y-0.5"
            />
          </a>
          <a href="">
            <ShoppingBag
              size={24}
              className="bg-white/35 backdrop-blur-md w-auto h-auto p-3 rounded-xl hover:bg-slate-50/20 cursor-pointer transition-all duration-150 hover:translate-y-0.5"
            />
          </a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
