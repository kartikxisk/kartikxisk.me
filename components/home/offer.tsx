import { services, steps } from "@/lib/data/services";

/** What clients can hire me for, then how a project runs. */
export const Offer = () => (
  <section id="services" aria-labelledby="services-title" className="bg-paper-2 text-ink">
    <div className="wrap py-20 md:py-32">
      <h2 id="services-title" className="title-1">
        What I take on
      </h2>
      <dl className="mt-12 grid border-t border-ink/10 md:mt-16 md:grid-cols-2 md:gap-x-12">
        {services.map((service) => (
          <div key={service.name} className="border-b border-ink/10 py-6">
            <dt className="title-3 font-display font-medium">{service.name}</dt>
            <dd className="mt-2 max-w-[52ch] text-ink-2">{service.detail}</dd>
          </div>
        ))}
      </dl>

      <h2 className="title-1 mt-24 md:mt-32">How it goes</h2>
      <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1fr_1fr_1.4fr] md:gap-12">
        {steps.map((step, i) => (
          <li key={step.name}>
            <span aria-hidden className="font-display text-5xl font-medium tracking-[-0.03em] text-ink-3">
              {i + 1}
            </span>
            <h3 className="title-3 mt-4">{step.name}</h3>
            <p className="mt-2 max-w-[44ch] text-ink-2">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
