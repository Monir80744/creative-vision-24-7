import { Link } from "@tanstack/react-router";
import { Globe, Menu, Radio, Search, X } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { CATEGORIES } from "../types/news";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-md">
      {/* Top bar */}
      <div className="bg-black border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            data-ocid="header.logo_link"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-sm border border-[#cc0000] bg-black">
              <Globe size={22} className="text-[#cc0000]" />
            </div>
            <div className="leading-tight">
              <div className="flex items-baseline gap-1">
                <span className="font-display font-black text-foreground text-lg tracking-tight leading-none">
                  CREATIVE
                </span>
                <span className="font-display font-black text-[#cc0000] text-lg tracking-tight leading-none">
                  VISION
                </span>
                <span className="font-display font-black text-foreground text-lg tracking-tight leading-none">
                  24-7
                </span>
              </div>
              <div className="text-muted-foreground text-[9px] font-body tracking-[0.2em] uppercase mt-0.5">
                সংবাদ • সত্য • বিনোদন
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                to={cat.href as "/national"}
                className="px-3 py-1.5 text-sm font-bengali text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 rounded-sm"
                activeProps={{ className: "text-[#cc0000] font-semibold" }}
                data-ocid={`nav.${cat.key}_link`}
              >
                {cat.labelBn}
              </Link>
            ))}
          </nav>

          {/* Right: social icons, search, live, menu */}
          <div className="flex items-center gap-2">
            {/* Social icons — desktop only */}
            <div className="hidden lg:flex items-center gap-1.5 mr-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-1.5 text-muted-foreground hover:text-[#1877f2] transition-colors"
                data-ocid="header.facebook_link"
              >
                <SiFacebook size={15} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-1.5 text-muted-foreground hover:text-[#ff0000] transition-colors"
                data-ocid="header.youtube_link"
              >
                <SiYoutube size={15} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="header.twitter_link"
              >
                <SiX size={13} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-1.5 text-muted-foreground hover:text-pink-400 transition-colors"
                data-ocid="header.instagram_link"
              >
                <SiInstagram size={14} />
              </a>
              <div className="w-px h-4 bg-border mx-1" />
            </div>

            {/* Search button */}
            <button
              type="button"
              aria-label="অনুসন্ধান"
              className="hidden sm:flex p-2 text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="header.search_button"
            >
              <Search size={17} />
            </button>

            <Link
              to="/live-tv"
              className="hidden sm:flex items-center gap-2 bg-[#cc0000] hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-sm transition-colors font-body tracking-wide uppercase"
              data-ocid="header.live_tv_button"
            >
              <Radio size={12} className="animate-pulse" />
              সরাসরি
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="মেনু খুলুন"
              data-ocid="header.mobile_menu_toggle"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden bg-card border-b border-border py-2"
          data-ocid="header.mobile_menu"
        >
          <nav className="container mx-auto px-4 flex flex-col gap-0.5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                to={cat.href as "/national"}
                className="py-2.5 px-3 text-sm font-bengali text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors rounded-sm"
                onClick={() => setMenuOpen(false)}
                data-ocid={`mobile_nav.${cat.key}_link`}
              >
                {cat.labelBn}
              </Link>
            ))}
            <Link
              to="/live-tv"
              className="py-2.5 px-3 text-sm font-bengali text-[#cc0000] font-semibold"
              onClick={() => setMenuOpen(false)}
              data-ocid="mobile_nav.live_tv_link"
            >
              🔴 সরাসরি সম্প্রচার
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
