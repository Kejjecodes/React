import "./header.css";
import logo from "../../assets/logo.svg";
import { FaHeart, FaBasketShopping } from "react-icons/fa6";

function Header() {
  return (
    <header className="header">
      <a href="/">
        <img src={logo} alt="logo" />
      </a>

      <form action="">
        <input type="search" placeholder="Sök produkter.." />
      </form>

      <div className="header-icons">
        <a href="#">
            <FaHeart />
        </a>
        <a href="#">
            <FaBasketShopping />
        </a>
        
      </div>

      <nav className="header-nav">
        <ul>
          <li>
            <a href="/">Nyheter</a>
          </li>
          <li>
            <a href="/">Topplistan</a>
          </li>
          <li>
            <a href="/">Rea</a>
          </li>
          <li>
            <a href="/">Kampanjer</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
