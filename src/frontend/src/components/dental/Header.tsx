import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Appointments", to: "/appointments" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled
          ? "rgba(255,255,255,0.72)"
          : "rgba(255,255,255,0.95)",
        backdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(0,0,0,0.06)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          data-ocid="header.logo.link"
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "#0071e3" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              role="img"
              aria-label="SmileCare tooth logo"
            >
              <path
                d="M12 2C9 2 6 4 6 7C6 9.5 7 11 8 12.5C9 14 9 17 9 19C9 20.1 9.9 21 11 21C11.6 21 12 20.5 12 20V14H12V20C12 20.5 12.4 21 13 21C14.1 21 15 20.1 15 19C15 17 15 14 16 12.5C17 11 18 9.5 18 7C18 4 15 2 12 2Z"
                fill="white"
              />
            </svg>
          </div>
          <span
            className="font-semibold text-lg tracking-tight"
            style={{ color: "#1d1d1f" }}
          >
            SmileCare
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[13px] font-medium transition-colors"
              activeProps={{
                className: "text-[13px] font-medium",
                style: { color: "#0071e3" },
              }}
              inactiveProps={{
                className: "text-[13px] font-medium",
                style: { color: "#1d1d1f" },
              }}
              data-ocid={`header.nav.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            to="/appointments"
            className="apple-btn apple-btn-primary text-[13px] px-5 py-2"
            data-ocid="header.book_appointment.button"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-xl transition-colors"
          style={{ color: "#1d1d1f" }}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          data-ocid="header.mobile_menu.toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2"
          style={{
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(0,0,0,0.04)",
          }}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium py-3 transition-colors"
                activeProps={{ style: { color: "#0071e3" } }}
                inactiveProps={{ style: { color: "#1d1d1f" } }}
                data-ocid={`header.mobile.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/appointments"
              onClick={() => setMobileOpen(false)}
              className="apple-btn apple-btn-primary mt-3 text-[15px]"
              data-ocid="header.mobile.book_appointment.button"
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
