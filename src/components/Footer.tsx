import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-[var(--cream)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <img src="/mitticool-logo-removebg-preview.png" alt="Mitticool" className="h-8 w-auto dark:brightness-0 dark:invert" />
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Soul of the Soil. Eco-friendly clay products, hand-thrown by rural women in Gujarat. Zero-watt cooling. Nutritious living.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-medium tracking-wide text-foreground">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-foreground">Shop All</Link></li>
            <li><Link to="/about" className="hover:text-foreground">Our Story</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-medium tracking-wide text-foreground">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link to="/bulk-orders" className="hover:text-foreground">Bulk Orders</Link></li>
            <li><Link to="/business" className="hover:text-foreground">Business With Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-medium tracking-wide text-foreground">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Mitticool. Crafted by hand, made to last.
        </div>
      </div>
    </footer>
  );
}
