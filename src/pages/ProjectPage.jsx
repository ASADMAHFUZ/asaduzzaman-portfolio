import { useEffect } from 'react';
import { BehanceIcon, FigmaIcon, GlobeIcon } from '../components/icons';
import { getProjectByPath } from '../data/projects';
import { navigateTo } from '../lib/navigate';

const LINK_META = [
  { key: 'website', label: 'Website', Icon: GlobeIcon },
  { key: 'figma', label: 'Figma', Icon: FigmaIcon },
  { key: 'behance', label: 'Behance', Icon: BehanceIcon },
];

function goHome(event) {
  event.preventDefault();
  navigateTo('/');
  requestAnimationFrame(() => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });
}

export default function ProjectPage({ path }) {
  const project = getProjectByPath(path);
  const links = LINK_META.map((meta) => {
    const stored = project?.links?.[meta.key] || '';
    const url =
      meta.key === 'website' ? stored || project?.links?.app || project?.links?.external || '' : stored;
    return { ...meta, url };
  }).filter((item) => item.url);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project
      ? `${project.title} | Md. Asadujjaman Mahfuz`
      : 'Project | Md. Asadujjaman Mahfuz';
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#1a1d21] text-white px-6 py-16">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-gray-400 mb-6">This project page is not available.</p>
          <a href="/#portfolio" onClick={goHome} className="text-[#FF8D5E]">
            Back to projects
          </a>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1d21] text-white">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#1a1d21]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <a
            href="/#portfolio"
            onClick={goHome}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            ← Back to projects
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20">
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#141618]">
          <img
            src={project.image}
            alt={`${project.title} cover`}
            className="w-full h-auto object-cover"
          />
        </section>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider bg-white/5 text-white/80 rounded-full border border-white/10">
            {project.subtitle}
          </span>
          {project.description ? (
            <span className="text-sm text-gray-500">{project.description}</span>
          ) : null}
        </div>

        <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">{project.title}</h1>
        {project.summary ? (
          <p className="max-w-3xl mt-5 text-lg sm:text-xl text-gray-300 leading-relaxed">{project.summary}</p>
        ) : null}
        {project.overview ? (
          <p className="max-w-3xl mt-4 text-gray-400 leading-relaxed">{project.overview}</p>
        ) : null}

        {links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3" aria-label="Project links">
            {links.map((item) => {
              const Icon = item.Icon;
              return (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-white/10 bg-white/[0.04] text-sm font-medium text-white hover:border-transparent hover:bg-gradient-to-r hover:from-[#FF8D5E] hover:to-[#FF6B6B] transition-all duration-200"
                >
                  <Icon />
                  {item.label}
                </a>
              );
            })}
          </div>
        ) : null}

        {project.highlights?.length ? (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold mb-6">Details</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {project.highlights.map((item) => (
                <article key={item.title} className="rounded-2xl border border-white/8 bg-[#212428] p-5">
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
