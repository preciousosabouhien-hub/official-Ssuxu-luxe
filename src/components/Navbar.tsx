"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faCartShopping } from "@fortawesome/free-solid-svg-icons" ;
import { usePathname } from "next/navigation" ;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link href="/"  onClick={closeMenu}>
              <div className="logo">
          <img
            src="/ssuxuluxe_hair.svg"
            alt="Ssuxuluxe Hair"
          /><span> Ssuxuluxe Hair</span>
        </div>


      </Link>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
       <FontAwesomeIcon icon={menuOpen ? faXmark : faBars } />
      </button>

      <nav
        id="main-navigation"
        className={menuOpen ? "nav-links open" : "nav-links"}
      >
        <Link href="/" className={pathname === "/" ? "active" : ""} onClick={closeMenu}>
          Home
        </Link>

        <Link href="/shop" className={pathname === "/shop" ? "active" : ""} onClick={closeMenu}>
          Shop
        </Link>

        <Link href="/about" className={pathname === "/about" ? "active" : ""} onClick={closeMenu}>
          About
        </Link>

        <Link href="/contact" className={pathname === "/contact" ? "active" : ""} onClick={closeMenu}>
          Contact
        </Link>
      </nav>

      <Link href="/cart" className="cart-link" onClick={closeMenu}>
      <FontAwesomeIcon icon={faCartShopping} /> ({cartCount})
      </Link>
    </header>
  );
}
