import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-yellow-500/30 bg-yellow-400/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="text-base uppercase tracking-widest transition-opacity hover:opacity-90 sm:text-lg"
        >
          <span className="font-semibold text-stone-800">Fornito</span>{" "}
          <span className="border-b-2 border-[#009246] font-extrabold text-[#009246]">
            De
          </span>
          <span className="border-b-2 border-white font-extrabold text-white">
            li
          </span>
          <span className="border-b-2 border-[#CE2B37] font-extrabold text-[#CE2B37]">
            zia
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-4 sm:flex-initial">
          <SearchOrder />
          <Username />
        </div>
      </div>
    </header>
  );
}
