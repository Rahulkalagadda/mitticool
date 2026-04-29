import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingCart, User, Instagram, Facebook, Twitter } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/40 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:py-4">
        <Link to="/" className="flex items-center gap-2 py-1" onClick={() => setOpen(false)}>
          <img 
            src="/mitticool-logo-removebg-preview.png" 
            alt="Mitticool" 
            className="h-10 w-auto object-contain dark:brightness-0 dark:invert" 
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-foreground ${
                  isActive ? "text-foreground font-medium" : "text-muted-foreground"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <ThemeToggle />
            <Link to="/cart" className="text-muted-foreground hover:text-foreground transition-colors">
              <ShoppingCart className="h-5 w-5" />
            </Link>
            <Link to="/cart" className="text-muted-foreground hover:text-foreground transition-colors">
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Mobile Icons and Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <Link to="/cart" className="text-foreground p-1.5" onClick={() => setOpen(false)}>
            <ShoppingCart className="h-5 w-5" />
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors ${open ? 'bg-foreground text-background' : 'bg-transparent'}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 top-[73px] z-40 bg-background md:hidden h-[calc(100vh-73px)] flex flex-col"
          >
            <div className="flex flex-col px-8 py-10 gap-6 overflow-y-auto">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-serif text-foreground hover:text-[var(--clay)] transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-10 pt-10 border-t border-border"
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Connect with us</p>
                <div className="flex gap-6">
                  <a href="#" className="p-3 rounded-full bg-[var(--sand)]/30 text-[var(--clay)]"><Instagram className="h-6 w-6" /></a>
                  <a href="#" className="p-3 rounded-full bg-[var(--sand)]/30 text-[var(--clay)]"><Facebook className="h-6 w-6" /></a>
                  <a href="#" className="p-3 rounded-full bg-[var(--sand)]/30 text-[var(--clay)]"><Twitter className="h-6 w-6" /></a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-auto pb-10"
              >
                <Link 
                  to="/products" 
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-full bg-[var(--clay)] px-8 py-5 text-lg font-semibold text-[var(--cream)]"
                >
                  Shop the Collection
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
