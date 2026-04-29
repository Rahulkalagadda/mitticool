export default function Blog() {
  return (
    <div className="pt-4 pb-24 sm:pt-6 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Blog</h2>
          <p className="mt-2 text-lg leading-8 text-muted-foreground">
            Learn more about sustainable living, clay products, and our journey.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {[
            {
              title: "The Revolution of Zero-Electricity Cooling",
              excerpt: "How the MittiCool Clay Refrigerator is changing lives in over 50 countries using ancient evaporation techniques.",
              category: "Innovation",
              date: "April 15, 2024"
            },
            {
              title: "Recognized as a 'True Scientist' by Dr. APJ Abdul Kalam",
              excerpt: "A look back at the historical moment when our founder Mansukhbhai Prajapati was honored for his grassroots innovation.",
              category: "Heritage",
              date: "March 22, 2024"
            },
            {
              title: "Why Cooking in Clay is Better for Your Health",
              excerpt: "Understanding the alkaline properties and mineral enrichment that traditional terracotta brings to your kitchen.",
              category: "Health",
              date: "February 10, 2024"
            }
          ].map((post, idx) => (
            <article key={idx} className="flex flex-col items-start justify-between bg-white/50 dark:bg-white/5 p-8 rounded-3xl border border-border/50 hover:border-[var(--clay)]/30 transition-all hover:-translate-y-1">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={post.date} className="text-muted-foreground">{post.date}</time>
                <span className="relative z-10 rounded-full bg-[var(--sand)] px-3 py-1.5 font-medium text-[var(--clay-deep)]">{post.category}</span>
              </div>
              <div className="group relative">
                <h3 className="mt-6 font-serif text-2xl leading-tight text-foreground group-hover:text-[var(--clay)] transition-colors">
                  <a href="#">
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </div>
              <div className="mt-8 flex items-center gap-x-4">
                <div className="text-sm leading-6">
                  <p className="font-semibold text-foreground">
                    <a href="#">
                      <span className="absolute inset-0" />
                      Mitticool Editorial
                    </a>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
