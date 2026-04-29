import { Link } from "react-router-dom";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block border border-transparent hover:border-border rounded-3xl transition-all duration-500 p-3 -m-3 md:p-4 md:-m-4 bg-transparent hover:bg-white/50"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[var(--sand)]/20 aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="img-zoom h-full w-full object-cover"
        />
        <div className="absolute left-4 top-4 rounded-full bg-[var(--clay)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cream)] shadow-sm">
          {product.tag}
        </div>
      </div>
      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl leading-tight text-foreground">{product.name}</h3>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--clay)] whitespace-nowrap">
            {product.capacities[0]}
          </span>
        </div>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
          {product.category}
        </p>
      </div>
    </Link>
  );
}
