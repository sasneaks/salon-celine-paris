"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, Calendar, ArrowRight } from "lucide-react";
import { NAV_LINKS, SALON } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-500 border-b",
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-border/50 py-2"
            : "bg-background/60 backdrop-blur-sm border-transparent py-3 lg:py-4"
        )}
      >
        <div className="container-max flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-primary text-white flex items-center justify-center font-display text-lg lg:text-xl">
                C
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg lg:text-xl tracking-tight">
                Céline
              </span>
              <span className="text-[9px] lg:text-[10px] tracking-[0.3em] uppercase text-foreground-muted mt-0.5">
                Salon · Paris
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const hasChildren = "children" in link && link.children;
              const isActive =
                pathname === link.href ||
                (hasChildren && pathname.startsWith(link.href ?? "#@@"));

              if (hasChildren) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={link.href ?? "#"}
                      className={cn(
                        "flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors",
                        isActive ? "text-primary" : "text-foreground hover:text-primary"
                      )}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-300",
                          openDropdown === link.label && "rotate-180"
                        )}
                      />
                    </Link>
                    <div
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-300",
                        openDropdown === link.label
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      )}
                    >
                      <div className="bg-background border border-border shadow-2xl min-w-[240px] py-3">
                        {link.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block px-5 py-3 text-sm transition-colors hover:bg-background-alt hover:text-primary",
                              pathname === child.href && "text-primary bg-background-alt"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href ?? "#"}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors relative",
                    isActive ? "text-primary" : "text-foreground hover:text-primary"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${SALON.phone1Tel}`}
              className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            >
              <Phone size={15} />
              {SALON.phone1}
            </a>
            <Link href="/reservation" className="btn-gold !py-2.5 !px-5 !text-xs">
              <Calendar size={14} />
              <span>Réserver</span>
            </Link>
          </div>

          {/* Mobile: phone + burger */}
          <div className="lg:hidden flex items-center gap-1">
            <a
              href={`tel:${SALON.phone1Tel}`}
              aria-label="Appeler"
              className="w-10 h-10 flex items-center justify-center text-foreground hover:text-primary transition-colors"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              className="w-10 h-10 flex items-center justify-center text-foreground"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — full-screen drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-[70] bg-background transition-transform duration-500 ease-out",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
      >
        <div className="h-full flex flex-col overflow-hidden">
          {/* Top bar — same height as header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-display text-lg">
                C
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg">Céline</span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-foreground-muted mt-0.5">
                  Salon · Paris
                </span>
              </div>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 flex items-center justify-center hover:bg-background-alt rounded-full transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <nav className="px-5 py-4">
              {NAV_LINKS.map((link) => {
                const hasChildren = "children" in link && link.children;
                const isActive = pathname === link.href;
                return (
                  <div
                    key={link.label}
                    className="border-b border-border/60 last:border-0"
                  >
                    <Link
                      href={link.href ?? "#"}
                      onClick={() => !hasChildren && setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-2xl",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      <span>{link.label}</span>
                      {!hasChildren && (
                        <ArrowRight
                          size={18}
                          className="text-foreground-muted/50"
                        />
                      )}
                    </Link>
                    {hasChildren && (
                      <div className="pb-3 -mt-1">
                        {link.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center justify-between py-2.5 pl-1 text-sm",
                              pathname === child.href
                                ? "text-primary"
                                : "text-foreground-muted hover:text-foreground"
                            )}
                          >
                            <span>— {child.label}</span>
                            <ArrowRight size={14} className="opacity-30" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Footer CTAs */}
          <div className="border-t border-border bg-background-alt px-5 py-5 space-y-3">
            <Link
              href="/reservation"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors w-full"
            >
              <Calendar size={15} />
              <span>Prendre rendez-vous</span>
            </Link>
            <a
              href={`tel:${SALON.phone1Tel}`}
              className="flex items-center justify-center gap-2 bg-white border border-border text-foreground px-6 py-3.5 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors w-full"
            >
              <Phone size={14} />
              <span>{SALON.phone1}</span>
            </a>
            <p className="text-center text-[11px] text-foreground-muted pt-2 leading-relaxed">
              {SALON.address}
              <br />
              Ouvert tous les jours · 10h — 19h
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
