import { Link } from "react-router-dom";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import heroBottle from "@/assets/Mitticool-bottle-image-copy-8-1-min-1-2-scaled.jpg";
import visionaryImage from "@/assets/117316631_3674485115898400_4173382344165306080_n.jpg";
import awardImg1 from "@/assets/achivements-and-awards-image-1-1.jpg";
import awardImg2 from "@/assets/achivements-and-awards-image-6.jpg";
import awardImg3 from "@/assets/achivements-and-awards-image-7-1.jpg";
import awardImg4 from "@/assets/achivements-and-awards-image-8-1.jpg";
import awardImg5 from "@/assets/achivements-and-awards-image-9-1.jpg";
import { ArrowRight, Leaf, ShieldCheck, Snowflake, Star, Globe, Award, Heart } from "lucide-react";
import Carousel, { CarouselItem } from "@/components/Carousel";
import { FiAward, FiGlobe, FiHeart, FiStar } from "react-icons/fi";
import { useIsMobile } from "@/hooks/use-mobile";

const achievements: CarouselItem[] = [
  {
    title: 'National Award 2005',
    description: 'Winner of the National Innovation Award presented by the President of India for Most Innovative Product.',
    id: 1,
    icon: <FiAward className="h-4 w-4 text-white" />,
    image: awardImg1
  },
  {
    title: 'Global Presence',
    description: 'Exporting the ancient wisdom of clay to more than 50 countries globally, spreading Indian culture.',
    id: 2,
    icon: <FiGlobe className="h-4 w-4 text-white" />,
    image: awardImg2
  },
  {
    title: 'Presidential Honor',
    description: 'Honored by Dr. APJ Abdul Kalam, who recognized Mansukhbhai as a true scientist of the soil.',
    id: 3,
    icon: <FiAward className="h-4 w-4 text-white" />,
    image: awardImg3
  },
  {
    title: 'Social Empowerment',
    description: 'Empowering over 500 rural women artisans through traditional pottery and sustainable livelihoods.',
    id: 4,
    icon: <FiHeart className="h-4 w-4 text-white" />,
    image: awardImg4
  },
  {
    title: 'Natural Cooling',
    description: 'The MittiCool refrigerator, a zero-electricity miracle that preserves the natural essence of food.',
    id: 5,
    icon: <FiStar className="h-4 w-4 text-white" />,
    image: awardImg5
  }
];

const usps = [
  { icon: Leaf, title: "Eco-friendly & handmade", body: "Crafted by skilled artisans using 100% natural river clay, sustaining both the earth and traditional livelihoods." },
  { icon: ShieldCheck, title: "Preserves natural taste", body: "Porous clay enhances the flavor of food and water, keeping it sweet, earthy, and naturally alkaline." },
  { icon: Snowflake, title: "No electricity needed", body: "Our revolutionary clay refrigerator and water filters use natural evaporation to cool and purify." },
];

const testimonials = [
  { id: 1, name: "Anjali D.", text: "The Mitticool refrigerator is a marvel. My vegetables stay fresh for days, and the water from the clay pot is incredibly refreshing. Highly recommended for a sustainable kitchen!", rating: 5 },
  { id: 2, name: "Rahul M.", text: "I bought the biryani pot and the taste is noticeably better than cooking in metal. The slow, even heat really makes a difference. Beautiful craftsmanship.", rating: 5 },
  { id: 3, name: "Priya S.", text: "I love my cherry cup set! It looks so rustic and elegant when serving guests. Knowing it's 100% natural and chemical-free gives me peace of mind.", rating: 5 },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const isMobile = useIsMobile();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-organic min-h-[85vh] flex items-center border-b border-border/50">
        <div className="mx-auto max-w-7xl px-6 pt-4 pb-20 lg:grid lg:grid-cols-12 lg:gap-16 lg:pt-6 lg:pb-32 lg:items-center">
          <div className="lg:col-span-7 lg:pr-8 flex flex-col justify-center">
            <div className="animate-[fade-in_1s_ease-out_both]">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--clay)]">
                Authentic Terracotta Since 2005
              </span>
              <h1 className="mt-8 font-serif text-4xl leading-[1.1] tracking-tight text-foreground md:text-7xl">
                The Soul <br />
                <span className="italic text-[var(--clay-deep)]">of the Soil.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base text-muted-foreground leading-relaxed md:mt-8 md:text-lg">
                Mitticool brings you the ancient wisdom of clay, reimagined for the modern home. Hand-thrown by rural women artisans, our zero-electricity refrigerators and cookware preserve the natural essence of life.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:mt-10">
                <Link
                  to="/products"
                  className="w-full sm:w-auto text-center rounded-full bg-[var(--clay)] px-10 py-5 text-base font-semibold text-[var(--cream)] shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl active:scale-95"
                >
                  Shop the Collection
                </Link>
                <Link to="/about" className="text-sm font-medium uppercase tracking-widest text-foreground underline underline-offset-8 hover:text-[var(--clay)] transition-colors py-2">
                  Our Story
                </Link>
              </div>
            </div>

            {/* Grounded Stats */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-border/50 pt-8 md:mt-20 md:gap-8 md:pt-10">
              <div className="flex flex-col">
                <p className="text-xl md:text-2xl font-serif text-foreground">500+</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Artisans Empowered</p>
              </div>
              <div className="flex flex-col">
                <p className="text-xl md:text-2xl font-serif text-foreground">0 Watt</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Electricity Used</p>
              </div>
              <div className="flex flex-col col-span-2 sm:col-span-1 border-t border-border/20 pt-4 sm:border-0 sm:pt-0">
                <p className="text-xl md:text-2xl font-serif text-foreground">Global</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Innovation Award</p>
              </div>
            </div>
          </div>

          <div className="relative mt-20 lg:col-span-5 lg:mt-0 flex items-center animate-[float_6s_ease-in-out_infinite]">
            <div className="animate-[fade-in_1.5s_ease-out_both] relative w-full">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[var(--clay)]/5 -z-10" />
              <div className="overflow-hidden rounded-2xl shadow-2xl bg-white/20">
                <img
                  src={heroBottle}
                  alt="Mitticool Clay Bottle"
                  className="h-full w-full object-cover grayscale-[10%] contrast-[1.05]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 clay-card p-6 rounded-xl max-w-[220px] shadow-xl">
                <p className="font-serif text-sm text-foreground italic leading-relaxed">"The water in a clay bottle is more than just a drink; it is life itself."</p>
                <p className="mt-3 text-[10px] uppercase tracking-widest text-[var(--clay)] font-bold">— Natural Cooling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip Marquee */}
      <section className="bg-background border-b border-border/50 py-12 overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[
            "National Award Winner", "Forbes Featured", "BBC Innovation", "Make in India", "UNESCO Recognition", "Presidential Award"
          ].map((item, i) => (
            <div key={i} className="flex items-center mx-6 md:mx-12 grayscale opacity-40 hover:opacity-100 transition-opacity">
              <span className="font-serif text-lg md:text-xl tracking-wide">{item}</span>
              <div className="ml-6 md:ml-12 h-1 w-1 rounded-full bg-border" />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {[
            "National Award Winner", "Forbes Featured", "BBC Innovation", "Make in India", "UNESCO Recognition", "Presidential Award"
          ].map((item, i) => (
            <div key={`dup-${i}`} className="flex items-center mx-6 md:mx-12 grayscale opacity-40">
              <span className="font-serif text-lg md:text-xl tracking-wide">{item}</span>
              <div className="ml-6 md:ml-12 h-1 w-1 rounded-full bg-border" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between gap-6">
          <Reveal animation="fade-right">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Shop by</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">Categories</h2>
          </Reveal>
          <Reveal animation="fade-left" delay={200}>
            <Link to="/products" className="hidden text-sm text-muted-foreground hover:text-foreground md:inline">
              View all →
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 3).map((cat, idx) => (
            <Reveal key={cat.name} animation="fade-up" delay={idx * 100}>
              <Link
                to={`/products?category=${cat.name}`}
                className="group relative block overflow-hidden rounded-3xl bg-[var(--sand)]/50 hover-lift h-full"
              >
                <div className="aspect-[4/3] sm:aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="img-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--clay-deep)]/90 via-[var(--clay-deep)]/40 to-transparent p-6 pt-20">
                  <h3 className="font-serif text-2xl text-[var(--cream)]">{cat.name}</h3>
                  <p className="mt-1 max-w-xs text-sm text-[var(--cream)]/90">{cat.blurb}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founder's Story Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative">
            <div className="absolute -left-10 -top-10 text-[10rem] md:-left-20 md:-top-20 md:text-[20rem] font-serif text-[var(--clay)] opacity-[0.03] select-none">Soil</div>
            <div className="grid items-start gap-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal animation="scale-up">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                    <img
                      src={visionaryImage}
                      alt="Mansukhbhai Prajapati - The Visionary"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-7 lg:pt-12">
                <Reveal animation="fade-up">
                  <span className="text-[var(--clay)] font-bold uppercase tracking-widest text-xs">The Visionary</span>
                  <h2 className="mt-4 font-serif text-3xl md:text-6xl text-foreground">
                    Mansukhbhai <br />
                    <span className="italic text-[var(--clay-deep)]">Prajapati.</span>
                  </h2>
                  <div className="mt-8 space-y-4 md:mt-10 md:space-y-6 text-base md:text-xl text-muted-foreground font-light leading-relaxed">
                    <p>
                      "Every piece of clay has a story. In my village, we don't just shape pots; we shape a legacy that breathes with the earth."
                    </p>
                    <p>
                      Born into a lineage of seven generations of potters, Mansukhbhai transformed a local craft into a global revolution. His journey from a tea stall worker to an international innovator is etched in the terracotta he creates.
                    </p>
                    <p>
                      The MittiCool refrigerator was born not from technology, but from the necessity following the 2001 earthquake. It proved that the "soul of the soil" could solve modern challenges without a single watt of electricity.
                    </p>
                  </div>

                  <div className="mt-12 inline-flex items-center gap-12">
                    <div className="flex flex-col">
                      <span className="text-3xl font-serif text-foreground">7th</span>
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Generation</span>
                    </div>
                    <div className="h-10 w-[1px] bg-border" />
                    <div className="flex flex-col">
                      <span className="text-3xl font-serif text-foreground">50+</span>
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Countries</span>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Carousel Section */}
      <section className="bg-[var(--clay)]/5 py-24 overflow-hidden border-y border-border/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <Reveal animation="fade-up">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--clay)] font-bold">Recognition</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground">Global Impact & Honors</h2>
            </Reveal>
          </div>
          
          <Reveal animation="scale-up" delay={200}>
            <div className="flex justify-center items-center h-[450px] md:h-[700px]">
              <Carousel 
                items={achievements}
                baseWidth={isMobile ? 320 : 750}
                autoplay={true}
                autoplayDelay={6000}
                pauseOnHover={true}
                loop={true}
                round={false}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="bg-[var(--clay)] py-24 text-[var(--cream)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] opacity-80">Our Craft</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Handcrafted by Rural Women</h2>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {[
              { step: "01", title: "Pure River Clay", body: "We source 100% natural river clay, free from chemicals and lead, ensuring health with every use." },
              { step: "02", title: "Hand-Thrown", body: "Each piece is hand-moulded by skilled rural women, preserving traditional pottery techniques." },
              { step: "03", title: "Natural Firing", body: "Our products are fired in traditional kilns, giving them the unique strength and porous quality." }
            ].map((p, i) => (
              <Reveal key={p.step} animation="fade-up" delay={i * 150} className="relative p-8 rounded-3xl border border-[var(--cream)]/20 hover:bg-white/5 transition-colors">
                <span className="font-serif text-6xl opacity-10 absolute right-8 top-8">{p.step}</span>
                <h3 className="font-serif text-2xl mb-4">{p.title}</h3>
                <p className="opacity-80 leading-relaxed">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="relative overflow-hidden bg-mesh py-24">
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal animation="fade-up" className="mx-auto max-w-2xl text-center">
            <p className="inline-block rounded-full bg-[var(--leaf)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--leaf)]">Why choose us</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-balance text-foreground">
              The quiet wisdom of the earth.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {usps.map((usp) => (
              <div key={usp.title} className="group glass-card flex flex-col items-center text-center p-8 rounded-3xl transition-transform hover:-translate-y-2 hover:shadow-xl hover:shadow-[var(--leaf)]/10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--clay)]/10 transition-colors group-hover:bg-[var(--clay)]/20">
                  <usp.icon className="h-8 w-8 text-[var(--clay)]" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{usp.title}</h3>
                <p className="mt-3 text-base text-muted-foreground leading-relaxed max-w-sm">{usp.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <Reveal animation="fade-right">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Discover</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">Our Bestsellers</h2>
          </Reveal>
          <Reveal animation="fade-left" delay={200}>
            <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground">
              Shop all →
            </Link>
          </Reveal>
        </div>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((p, idx) => (
            <Reveal key={p.slug} animation="fade-up" delay={idx * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden bg-mesh py-24 border-y border-border/50">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-md"></div>
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal animation="fade-up" className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Loved by Nature, Loved by You</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <Reveal key={testimonial.id} animation="fade-up" delay={idx * 150} className="clay-card rounded-2xl p-8 flex flex-col transition-all hover:-translate-y-1">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[var(--clay)] text-[var(--clay)]" />
                  ))}
                </div>
                <p className="text-lg text-foreground/90 italic flex-grow leading-relaxed font-light">"{testimonial.text}"</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-[var(--sand)] flex items-center justify-center text-[var(--clay-deep)] font-serif text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-[10px] text-[var(--clay)] uppercase tracking-widest font-bold">Verified Buyer</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-24">
        <Reveal animation="scale-up" duration={1000} className="relative overflow-hidden rounded-3xl bg-[var(--clay)] px-8 py-16 text-center md:px-16 md:py-24 shadow-elev">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
          <h2 className="relative font-serif text-4xl text-[var(--cream)] md:text-5xl text-balance">
            A kinder way to live,<br />shaped by hand.
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-lg text-[var(--cream)]/90">
            Browse the full Mitticool collection — from revolutionary clay refrigerators to everyday cookware.
          </p>
          <Link
            to="/products"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--cream)] px-8 py-4 text-base font-semibold text-[var(--clay-deep)] transition-all hover:gap-3 hover:bg-white shadow-md"
          >
            Explore Collection <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
