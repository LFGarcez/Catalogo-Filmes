import { Clapperboard } from "lucide-react";
import { Link } from "@tanstack/react-router";

function Header() {
  return (
    <header className="bg-blue-950 text-white px-4 sm:px-8 py-5">
      <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Clapperboard size={32} className="text-blue-400" />

          <span className="text-lg sm:text-2xl font-bold">
            Catálogo de Filmes
          </span>
        </Link>
        
      </div>
    </header>
  );
}

export default Header;
