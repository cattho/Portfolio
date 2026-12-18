import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import {
  AiOutlineFundProjectionScreen,
  AiOutlineHistory,
  AiOutlineHome,
  AiOutlineUser,
} from "react-icons/ai";
import { FiMenu, FiX } from "react-icons/fi";
import { useTranslation } from "../i18n/useTranslation";
import LanguageToggle from "./LanguageToggle/LanguageToggle";
import ThemeToggle from "./ThemeToggle/ThemeToggle";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const router = useRouter();
  const { copy } = useTranslation();

  const navigationItems = [
    {
      href: "/#home",
      pathname: "/",
      label: copy.nav.home,
      Icon: AiOutlineHome,
    },
    {
      href: "/about",
      pathname: "/about",
      label: copy.nav.about,
      Icon: AiOutlineUser,
    },
    {
      href: "/projects",
      pathname: "/projects",
      label: copy.nav.projects,
      Icon: AiOutlineFundProjectionScreen,
    },
    {
      href: "/resume",
      pathname: "/resume",
      label: copy.nav.trajectory,
      Icon: AiOutlineHistory,
    },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [router.asPath]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const renderLinks = (mobile = false) =>
    navigationItems.map(({ href, pathname, label, Icon }) => {
      const isActive = router.pathname === pathname;

      return (
        <Link
          key={href}
          href={href}
          className={`nav-link${mobile ? " mobile-nav-link" : ""}${
            isActive ? " active" : ""
          }`}
          aria-current={isActive ? "page" : undefined}
          onClick={closeMenu}
        >
          <Icon className="nav-link-icon" aria-hidden="true" />
          <span>{label}</span>
        </Link>
      );
    });

  return (
    <header className="main-navigation">
      <nav className="navigation-frame" aria-label={copy.nav.primaryAria}>
        <div className="nav-shell">
          <Link
            href="/#home"
            className="nav-brand"
            aria-label={copy.nav.brandAria}
            onClick={closeMenu}
          >
            <span className="nav-monogram" aria-hidden="true">
              SG
            </span>
            <span className="nav-brand-name">Sebastian Giraldo</span>
          </Link>

          <div className="desktop-navigation">{renderLinks()}</div>

          <div className="nav-controls">
            <LanguageToggle onLanguageChange={closeMenu} />
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="mobile-menu-button"
              aria-label={isMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              {isMenuOpen ? (
                <FiX aria-hidden="true" />
              ) : (
                <FiMenu aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`mobile-navigation${isMenuOpen ? " open" : ""}`}
          hidden={!isMenuOpen}
        >
          {renderLinks(true)}
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
