import { useEffect } from 'react';
import ServiceCover from '../components/ServiceCover';
import { SERVICE_ICONS } from '../components/icons';
import { getService, SERVICES } from '../data/services';
import { SKILLS } from '../data/skills';
import { SkillVisual } from '../components/Skills';
import { navigateTo } from '../lib/navigate';

function go(event, path) {
  event.preventDefault();
  navigateTo(path);
}

export default function ServicePage({ slug }) {
  const service = getService(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = service
      ? `${service.title} | Md. Asadujjaman Mahfuz`
      : 'Service | Md. Asadujjaman Mahfuz';
  }, [service]);

  if (!service) {
    return (
      <main className="min-h-screen bg-[#1a1d21] text-white px-6 py-16">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-gray-400 mb-6">This service page is not available.</p>
          <a href="/#about" onClick={(event) => go(event, '/#about')} className="text-[#FF8D5E]">
            Back
          </a>
        </div>
      </main>
    );
  }

  const others = SERVICES.filter((item) => item.slug !== service.slug);
  const relatedTools = (service.tools || [])
    .map((name) => SKILLS.find((skill) => skill.name === name))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#1a1d21] text-white">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#1a1d21]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="/#about"
            onClick={(event) => go(event, '/#about')}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20">
        <ServiceCover service={service} />

        <div className="service-intro max-w-3xl mt-10 space-y-5">
          {service.perspective.paragraphs.map((text, index) => (
            <p
              key={text.slice(0, 24)}
              className={
                index === 0
                  ? 'text-lg sm:text-xl text-gray-300 leading-relaxed'
                  : 'text-gray-400 leading-relaxed'
              }
            >
              {text}
            </p>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold mb-6">What this includes</h2>
          <ol className="service-flow">
            {service.includes.map((item, index) => (
              <li key={item.title} className="service-flow-step">
                <div className="service-flow-head">
                  <span className="service-flow-num">{String(index + 1).padStart(2, '0')}</span>
                  {index < service.includes.length - 1 && (
                    <span className="service-flow-link" aria-hidden="true" />
                  )}
                </div>
                <article className="service-flow-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold mb-6">What clients get</h2>
          <ul className="flex flex-wrap gap-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-gray-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        {relatedTools.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-4 mb-5">
              <h2 className="text-2xl font-semibold">Using tools</h2>
              <span className="hidden sm:block h-px flex-1 ml-4 bg-gradient-to-r from-white/15 to-transparent" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {relatedTools.map((skill) => (
                <div key={skill.name} className="group relative">
                  <div className="relative p-[1px] rounded-xl bg-gradient-to-br from-white/10 to-white/5 hover:from-[#FF8D5E]/50 hover:to-[#FF6B6B]/50 transition-all duration-300">
                    <div className="flex flex-col items-center space-y-3 sm:space-y-4 bg-[#1e2024] p-4 sm:p-5 w-full rounded-xl">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-gradient-to-r from-[#FF8D5E] to-[#FF6B6B] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center">
                        <SkillVisual skill={skill} />
                      </div>
                      <h3 className="text-gray-400 text-xs md:text-sm font-medium text-center group-hover:bg-gradient-to-r group-hover:from-[#FF8D5E] group-hover:to-[#FF6B6B] group-hover:bg-clip-text group-hover:text-transparent transition-colors duration-300">
                        {skill.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 rounded-3xl border border-white/8 bg-gradient-to-br from-[#FF8D5E]/10 to-transparent p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h2 className="text-2xl font-semibold">Need this for a project?</h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Send a note with what you are building. I reply with how I can help.
            </p>
          </div>
          <a
            href="/#contact"
            onClick={(event) => go(event, '/#contact')}
            className="shrink-0 inline-flex justify-center px-5 py-3 rounded-full bg-gradient-to-r from-[#FF8D5E] to-[#FF6B6B] font-medium"
          >
            Contact me
          </a>
        </section>

        <section className="mt-16">
          <div className="flex items-end justify-between gap-4 mb-5">
            <h2 className="text-2xl font-semibold">Other services</h2>
            <span className="hidden sm:block h-px flex-1 ml-4 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {others.map((item) => {
              const Icon = SERVICE_ICONS[item.icon];
              return (
                <a
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  onClick={(event) => go(event, `/services/${item.slug}`)}
                  className="group relative flex h-full flex-col rounded-2xl border border-white/8 bg-[#212428] p-4 hover:-translate-y-1 hover:border-[#FF8D5E]/50 transition-all duration-300"
                >
                  <span className="absolute inset-x-5 top-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF8D5E] to-[#FF6B6B] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF8D5E]/15 to-[#FF6B6B]/10 group-hover:from-[#FF8D5E]/25 group-hover:to-[#FF6B6B]/20 transition-colors">
                    {Icon ? <Icon /> : null}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-white leading-snug group-hover:text-[#FF8D5E] transition-colors">
                    {item.title}
                  </span>
                  <span className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-500">{item.description}</span>
                  <span className="mt-auto pt-4 text-xs font-medium text-[#FF8D5E] inline-flex items-center gap-1">
                    View
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
