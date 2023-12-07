import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-yellow-400 px-4 py-3 uppercase sm:px-6">
      <Link to="/" className="tracking-widest">
        <span className="font-medium text-stone-700">Fornito</span>{" "}
        <span className="font-bold text-[#009246] border-b-2 border-[#009246]">
          De
        </span>
        <span className="font-bold text-[#F1F2F1] border-b-2 border-[#F1F2F1]">
          li
        </span>
        <span className="font-bold text-[#CE2B37] border-b-2 border-[#CE2B37]">
          zia
        </span>
      </Link>

      <SearchOrder />

      <Username />
    </header>
  );
}
