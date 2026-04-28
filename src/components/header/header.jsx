import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header() {
  return (
    <header className="flex h-[90px] w-full items-center justify-between bg-layout-dark shadow-header text-white">
      <div className="pl-[30px]">
        <img src={logo} alt="SportSee logo" className="h-[60px]" />
      </div>

      <nav className="flex flex-1 items-center justify-evenly">
        <NavLink to="/" className="text-2xl text-white no-underline">
          Accueil
        </NavLink>
        <NavLink to="/user/18" className="text-2xl text-white no-underline">
          Profil
        </NavLink>
        <NavLink to="/settings" className="text-2xl text-white no-underline">
          Réglage
        </NavLink>
        <NavLink to="/community" className="text-2xl text-white no-underline">
          Communauté
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
