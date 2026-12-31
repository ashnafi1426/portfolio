import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ArrowLeft, ArrowRight, Phone, Target, Sparkles } from 'lucide-react';
import { getPublicPortfolioData } from '@/lib/data';
import { toServiceSlug } from '@/lib/slug';
import { getServiceDetailContent } from '@/lib/service-details';
import { Header } from '@/components/public/Header';
import { Contact } from '@/components/public/Contact';
import { Footer } from '@/components/public/Footer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getPublicPortfolioData();
  const service = services.find((s) => toServiceSlug(s.title) === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | Ashenafi Sileshi`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { profile, settings, services } = await getPublicPortfolioData();

  const service = services.find((s) => toServiceSlug(s.title) === slug);
  if (!service) {
    notFound();
  }

  const detail = getServiceDetailContent(slug, service.title);
  const otherServices = services.filter((s) => s.id !== service.id);

  const resolvedProfile = profile ?? {
    name: 'Ashenafi Sileshi',
    phone: '+251968277909',
    publicEmail: 'ashenafisileshi7@gmail.com',
    githubUrl: 'https://github.com/ashnafi1426',
    linkedinUrl: 'https://www.linkedin.com/in/ashenafi-sileshi-3736aa362/',
    telegramUrl: 'https://t.me/ashe1426',
    cvUrl: '/cv/Ashenafi_Sileshi_CV.jpg',
  };

  const footerText =
    settings?.footerText ??
    'Engineering full-stack web platforms, scalable APIs, and clean digital experiences.';

  const iconClass =
    service.icon === 'smartphone'
      ? 'bi-phone'
      : service.icon === 'server'
        ? 'bi-server'
        : 'bi-layers-fill';

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-zinc-950 dark:text-white">
      <Header
        cvUrl={resolvedProfile.cvUrl}
        phone={resolvedProfile.phone}
        services={services.map((s) => ({ id: s.id, title: s.title }))}
      />

      <main className="flex-1">
        {/* Service Hero */}
        <section className="py-12 lg:py-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b]">
          <div className="container-site max-w-5xl">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>

            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center text-xl shrink-0">
                <i className={`bi ${iconClass}`}></i>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  Service Details
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mt-1">
                  {service.title}
                </h1>
              </div>
            </div>

            <p className="text-base sm:text-lg font-medium text-zinc-800 dark:text-zinc-200 max-w-3xl mb-3">
              {detail.tagline}
            </p>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed mb-8">
              {service.shortDescription}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/#contact" className="btn btn-primary px-6 py-3 rounded-xl text-sm">
                <span>Start This Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {resolvedProfile.phone && (
                <a
                  href={`tel:${resolvedProfile.phone.replace(/\s+/g, '')}`}
                  className="btn btn-ghost px-6 py-3 rounded-xl text-sm"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  <span>{resolvedProfile.phone}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Deliverables & Who It's For */}
        <section className="py-14 lg:py-20 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0d10]">
          <div className="container-site max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800">
                <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-2">
                  What&apos;s Included
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                  Core deliverables included with {service.title}.
                </p>
                <div className="space-y-3">
                  {service.clientGets.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-50 dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800">
                <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span>Who This Is For</span>
                </h2>
                <ul className="space-y-3">
                  {detail.whoItsFor.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="text-accent font-bold mt-0.5">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 space-y-4">
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span>Key Benefits</span>
                </h3>
                {detail.keyBenefits.map((b) => (
                  <div
                    key={b.title}
                    className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800"
                  >
                    <div className="font-semibold text-sm text-zinc-950 dark:text-white">
                      {b.title}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>

              {service.tools.length > 0 && (
                <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-4 font-semibold">
                    Tools &amp; Platforms Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.tools.map((tool) => (
                      <span key={tool} className="tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white mb-2">
                  Ready to get started?
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                  Book a free discovery call or send your requirements for a clear timeline and
                  quote.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link href="/#contact" className="btn btn-primary text-xs w-full">
                    Request Quote
                  </Link>
                  {resolvedProfile.telegramUrl && (
                    <a
                      href={resolvedProfile.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost text-xs w-full"
                    >
                      Message on Telegram
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Workflow */}
        <section className="py-14 lg:py-20 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b]">
          <div className="container-site max-w-5xl">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white mb-8">
              How {service.title} Works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {detail.workflow.map((w) => (
                <div
                  key={w.step}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] p-5"
                >
                  <div className="w-9 h-9 rounded-full bg-accent text-white font-mono text-xs font-bold flex items-center justify-center mb-3">
                    {w.step}
                  </div>
                  <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-1">
                    {w.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {w.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQ */}
        <section className="py-14 lg:py-20 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0d10]">
          <div className="container-site max-w-5xl">
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {detail.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5"
                >
                  <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-white mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Services */}
        {otherServices.length > 0 && (
          <section className="py-14 lg:py-20 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b]">
            <div className="container-site max-w-5xl">
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white mb-6">
                Explore Other Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherServices.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${toServiceSlug(s.title)}`}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] p-5 hover:border-accent transition-colors"
                  >
                    <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-3">
                      {s.shortDescription}
                    </p>
                    <span className="font-mono text-xs text-accent font-semibold">
                      View details &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Direct Inquiry Form pre-selected for this service */}
        <Contact profile={resolvedProfile} defaultProjectType={service.title} />
      </main>

      <Footer
        name={resolvedProfile.name}
        footerText={footerText}
        githubUrl={resolvedProfile.githubUrl}
        linkedinUrl={resolvedProfile.linkedinUrl}
        telegramUrl={resolvedProfile.telegramUrl}
      />
    </div>
  );
}
