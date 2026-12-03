import { Gallery } from "@/components/gallery"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { photos, pricing, site } from "@/lib/data/site"

export default function Page() {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Introduction */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
          <p className="mb-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">
            {site.title}
          </p>
          <h1 className="max-w-3xl font-heading text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.intro}
          </p>
        </section>

        {/* Work */}
        <section
          id="work"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 pb-24"
        >
          <div className="mb-10 flex items-end justify-between border-b border-border/60 pb-4">
            <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
              Selected work
            </h2>
            <span className="text-sm text-muted-foreground">
              {photos.length} photographs
            </span>
          </div>
          <Gallery />
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="border-t border-border/60 bg-muted/30"
        >
          <div className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24">
            <div className="mb-12 max-w-xl">
              <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
                Pricing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Every commission is different, so I quote to the brief. The
                starting points below give a sense of how a sitting or project
                is shaped — reach out for a precise figure.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {pricing.map((tier) => (
                <div
                  key={tier.name}
                  className={
                    tier.highlighted
                      ? "border border-foreground bg-background p-8"
                      : "border border-border bg-background p-8"
                  }
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-heading text-xl tracking-tight">
                      {tier.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-2xl font-light text-foreground">
                    {tier.price}
                    <span className="ml-1 text-sm text-muted-foreground">
                      {tier.unit}
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-foreground/80"
                      >
                        <span className="mt-1.5 size-1 shrink-0 bg-foreground/40" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24"
        >
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
              Contact
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              For commissions, prints, or collaborations, the easiest way to
              reach me is by email.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block text-lg font-medium underline decoration-border underline-offset-8 transition-colors hover:decoration-foreground"
            >
              {site.email}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
