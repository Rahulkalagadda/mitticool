import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useState, useEffect } from "react";
import { ArrowLeft, Check, ShoppingCart, Star } from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);

  const [activeCap, setActiveCap] = useState(product?.capacities[0] || "");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) {
      // Could redirect to 404 or show not found
    } else {
      setActiveCap(product.capacities[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Product not found</h1>
        <Link to="/products" className="mt-6 inline-block text-sm underline underline-offset-4">
          Back to collection
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  // Mock data for new requirements
  const mockPrice = 1499;
  const mockRating = 4.8;
  const mockReviews = 124;
  const inStock = true;
  const mockSpecs = [
    { label: "Material", value: "100% Natural River Clay" },
    { label: "Weight", value: "Varies by capacity" },
    { label: "Dimensions", value: "Standard" },
    { label: "Care", value: "Hand wash only, no soap" }
  ];

  return (
    <div>
      <div className="mx-auto max-w-7xl px-6 pt-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to collection
        </Link>
      </div>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-6 md:grid-cols-2 md:py-12">
        <div className="animate-[fade-in_0.6s_ease-out_both]">
          <div className="overflow-hidden rounded-3xl bg-[var(--sand)]/40 aspect-square">
            <img
              src={product.image}
              alt={product.name}
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
          {/* Image Gallery */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="overflow-hidden rounded-2xl bg-[var(--sand)]/30 aspect-square cursor-pointer hover:opacity-80 transition-opacity">
                <img
                  src={product.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90"
                  style={{ transform: `scale(${1 + i * 0.05})` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="animate-[fade-up_0.7s_ease-out_both]">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{product.category}</p>
          <h1 className="mt-3 font-serif text-3xl md:text-5xl lg:text-6xl text-balance">{product.name}</h1>
          
          {/* Rating & Stock */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{mockRating}</span>
              <span className="text-sm text-muted-foreground">({mockReviews} reviews)</span>
            </div>
            <span className="hidden sm:inline text-muted-foreground">|</span>
            {inStock ? (
              <span className="text-sm font-medium text-green-600">In Stock</span>
            ) : (
              <span className="text-sm font-medium text-red-600">Out of Stock</span>
            )}
          </div>

          {/* Price */}
          <p className="mt-6 text-2xl md:text-3xl font-medium text-foreground">₹{mockPrice.toLocaleString()}</p>
          
          <p className="mt-4 text-base md:mt-5 md:text-lg text-muted-foreground text-balance">{product.description}</p>

          <div className="mt-8 border-t border-border pt-8">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-foreground font-medium">Capacity / Size</p>
            <div className="flex flex-wrap gap-2">
              {product.capacities.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCap(c)}
                  className={`rounded-xl border px-5 py-2.5 text-sm font-medium transition-all ${
                    activeCap === c
                      ? "border-[var(--clay)] bg-[var(--clay)] text-[var(--cream)] shadow-sm"
                      : "border-border/50 hover:border-[var(--clay)] bg-background"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center justify-between border border-border rounded-full bg-background px-4 py-2 sm:py-0">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground text-xl font-medium">-</button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground text-xl font-medium">+</button>
            </div>
            <button
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-[var(--clay-deep)] hover:gap-3 shadow-md"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>
          </div>
          <button className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--sand)] px-8 py-4 text-base font-semibold text-foreground transition-all hover:bg-[var(--sand)]/80">
            Buy Now
          </button>

          {/* Features */}
          <Reveal className="mt-12">
            <h3 className="font-serif text-2xl mb-4 text-[var(--clay-deep)]">Key Features</h3>
            <ul className="space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-base text-foreground/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--clay)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Specifications */}
          <Reveal delay={100} className="mt-12">
            <h3 className="font-serif text-2xl mb-4 text-[var(--clay-deep)]">Specifications</h3>
            <div className="border border-border/50 rounded-2xl overflow-hidden">
              {mockSpecs.map((spec, idx) => (
                <div key={spec.label} className={`flex px-6 py-4 ${idx !== mockSpecs.length - 1 ? 'border-b border-border/50' : ''}`}>
                  <span className="w-1/3 text-sm font-medium text-muted-foreground">{spec.label}</span>
                  <span className="w-2/3 text-sm text-foreground">{spec.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-16 border-t border-border/50 mt-10">
          <Reveal animation="fade-right">
            <h2 className="mb-10 font-serif text-3xl">You may also like</h2>
          </Reveal>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, idx) => (
              <Reveal key={p.slug} animation="fade-up" delay={idx * 100}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
