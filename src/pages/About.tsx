import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";

export default function About() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 pt-4 pb-10 text-center md:pt-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground animate-[fade-up_0.5s_ease-out_both]">Our story</p>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl text-balance animate-[fade-up_0.7s_ease-out_both]">
          Clay, hands,<br />
          <span className="italic text-[var(--clay)]">and sustainability.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground text-balance animate-[fade-up_0.9s_ease-out_both]">
          Founded by Mansukhbhai Prajapati, Mitticool is born from a deep-rooted pottery background with a singular focus on sustainable living.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="space-y-12 text-lg leading-relaxed text-foreground/90">
          <Reveal animation="fade-up">
            <h2 className="font-serif text-3xl mb-4 text-[var(--clay-deep)]">The Journey of the Soil Man</h2>
            <p>
              Mitticool is the brainchild of Mansukhbhai Prajapati, a visionary artisan who transformed a lineage of traditional pottery into a global movement for sustainable living. His journey from a humble tea stall worker to an internationally recognized innovator—honoured by the President of India—is at the heart of every product we create.
            </p>
            <p className="mt-4">
              After the 2001 Gujarat earthquake, Mansukhbhai saw the struggle of those without electricity or basic resources. This led to the creation of the MittiCool Clay Refrigerator, a revolutionary zero-watt cooling solution that put Indian craftsmanship on the global map.
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={100}>
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="font-serif text-3xl mb-4 text-[var(--clay-deep)]">Our Vision</h2>
                <p className="italic text-muted-foreground">
                  "To bring the best of clay in front of the entire world. We want to highlight all the amazing benefits of using clay products. Not only do you get much more tasty and nutritious food but clay also adds more health points to the cooked food."
                </p>
                <p className="mt-4">
                  Mitti Cool intends to be admired for our people, partners, and products globally, symbolizing our culture worldwide and supporting government initiatives like Make in India and Rural Employment Schemes.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-3xl mb-4 text-[var(--clay-deep)]">Our Mission</h2>
                <p>
                  We aim to represent India at the international level by bringing forth our precious knowledge of science and cooking to the globe. Our mission is to set new standards and plant ideas to discover opportunities overseas, targeting a presence in more than 50 countries in the upcoming years.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={200}>
            <h2 className="font-serif text-3xl mb-6 text-[var(--clay-deep)] text-center">Heritage & Milestones</h2>
            <div className="space-y-6 border-l-2 border-[var(--clay)]/20 pl-8 ml-4">
              {[
                { year: "2003", detail: "Award by Gujarat MatiKamKalakari Board, Gandhinagar." },
                { year: "2004", detail: "State Award by Government of Gujarat." },
                { year: "2005", detail: "National Award for Most Innovative Products by the Ministry of Rural Development." },
                { year: "2007", detail: "Recognized as 'True Scientist' by President Dr. APJ Abdul Kalam." },
                { year: "2009", detail: "National Award by President Pratibha Patil for Earthen Refrigerator and Filter." },
                { year: "Global", detail: "Featured in Forbes and international documentaries for sustainable innovation." }
              ].map((m, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--clay)] bg-background" />
                  <span className="font-bold text-[var(--clay)]">{m.year}</span>
                  <p className="mt-1 text-base text-muted-foreground">{m.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={300}>
            <h2 className="font-serif text-3xl mb-4 text-[var(--clay-deep)]">Manufacturing & Materials</h2>
            <p>
              MittiCool products are primarily crafted from high-quality **terracotta clay**, sourced for its natural cooling and health-preserving properties. Our manufacturing process blends traditional pottery craftsmanship with modern innovation, focusing on natural minerals and zero-electricity operation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--sand)]/30 mt-12 overflow-hidden">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-3">
          {[
            { n: "100%", label: "Natural river clay" },
            { n: "0", label: "Electricity for cooling" },
            { n: "1", label: "Planet to protect" },
          ].map((s, idx) => (
            <Reveal key={s.label} animation="scale-up" delay={idx * 150} className="text-center group p-8 rounded-3xl transition-colors hover:bg-[var(--clay)]/5">
              <p className="font-serif text-6xl text-[var(--clay)] transition-transform group-hover:scale-110">{s.n}</p>
              <p className="mt-4 text-sm uppercase tracking-wider text-muted-foreground font-medium">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal animation="fade-up">
          <h2 className="font-serif text-4xl">Join the sustainable movement.</h2>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-all hover:bg-[var(--clay-deep)] hover:gap-3"
          >
            Explore Collection →
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
