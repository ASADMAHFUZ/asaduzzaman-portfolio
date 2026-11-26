import { useEffect, useMemo, useState } from 'react';
import { navigateTo } from '../lib/navigate';
import { LOGGISTICK as data } from '../data/loggistick';
import '../styles/loggistick.css';

function AppLink({ to, className, children, onClick, ...rest }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        navigateTo(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

function IconTruck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 7h11v10H3V7Zm11 3h4l3 3v4h-7v-7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="18" r="1.6" fill="currentColor" />
      <circle cx="17" cy="18" r="1.6" fill="currentColor" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="m3 12 9 5 9-5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m3 16 9 5 9-5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconTrend() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 16 10 10l4 4 6-7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconLock() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconGithub() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.3-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.2 2.8 1a9.5 9.5 0 0 1 5 0c2-1.2 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.7 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function findNodeIdByName(name) {
  for (const layer of data.hld.layers) {
    for (const node of layer.nodes) {
      if (node.name === name || name.startsWith(node.name)) return node.id;
    }
  }
  return null;
}

function HighLevelDesign() {
  const [activeId, setActiveId] = useState('api');
  const [flowId, setFlowId] = useState(data.hld.flows[0].id);

  const active = data.hld.components[activeId] || data.hld.components.api;
  const connectedIds = useMemo(() => {
    const ids = new Set([activeId]);
    for (const c of active.connections || []) {
      const id = findNodeIdByName(c.target);
      if (id) ids.add(id);
    }
    return ids;
  }, [active, activeId]);

  const flow = data.hld.flows.find((f) => f.id === flowId) || data.hld.flows[0];

  return (
    <section id="hld" className="lg-section">
      <p className="lg-kicker mono">02 / System design</p>
      <h2>{data.hld.title}</h2>
      <p>{data.hld.lead}</p>
      <p>{data.hld.detail}</p>

      <div className="lg-hld-shell">
        <div className="lg-hld-toolbar">
          <div className="lg-sync-badges mono">
            <span>SYNC</span>
            <span>ASYNC</span>
          </div>
          <div className="lg-hld-hint">Select a component to trace its connections.</div>
        </div>

        <div className="lg-hld-grid">
          <div>
            {data.hld.layers.map((layer) => (
              <div key={layer.name} className="lg-layer">
                <p className="lg-layer-name mono">{layer.name}</p>
                <div className="lg-nodes">
                  {layer.nodes.map((node) => {
                    const isActive = activeId === node.id;
                    const isConnected = connectedIds.has(node.id) && !isActive;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        className={`lg-node${isActive ? ' is-active' : ''}${isConnected ? ' is-connected' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setActiveId(node.id)}
                      >
                        <strong>{node.name}</strong>
                        <span>{node.kind}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg-detail lg-fade" key={activeId}>
            <h3>{active.title}</h3>
            <p className="stack mono">{active.stack}</p>
            <p className="desc">{active.description}</p>
            <ul className="lg-connections">
              {active.connections.map((c, i) => {
                const targetId = findNodeIdByName(c.target);
                return (
                  <li key={`${c.target}-${c.via}-${i}`}>
                    <button type="button" onClick={() => targetId && setActiveId(targetId)}>
                      <div className="target">{c.target}</div>
                      <div className="via mono">{c.via}</div>
                      <div className="note">{c.note}</div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <h3>Key flows</h3>
      <div className="lg-flow-tabs" role="tablist" aria-label="Key flows">
        {data.hld.flows.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={flowId === f.id}
            className={flowId === f.id ? 'is-active' : ''}
            onClick={() => setFlowId(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <ol className="lg-steps lg-fade" key={flow.id}>
        {flow.steps.map((step, i) => (
          <li key={step}>
            <span className="step-num mono">{i + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <h3>Security & reliability</h3>
      <ul className="lg-bullet-list">
        {data.hld.security.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Deployment</h3>
      <ul className="lg-bullet-list">
        {data.hld.deployment.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function LoggistickPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Loggistick: NEMT & Transportation Management Platform';
    document.body.classList.add('loggistick-body');
    window.scrollTo(0, 0);
    return () => {
      document.body.classList.remove('loggistick-body');
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const ids = ['overview', 'architecture', 'hld', 'decisions', 'capabilities'];
    const observers = [];

    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="loggistick-page">
      <header className="lg-header">
        <div className="lg-container lg-header-inner">
          <AppLink to="/" className="lg-brand" aria-label="Home">
            <span className="lg-avatar">AM</span>
            <span>Asadujjaman Mahfuz</span>
          </AppLink>
          <button
            type="button"
            className="lg-menu-btn"
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 top-[72px] z-50 bg-[#0a0a0a] md:hidden">
          <nav className="lg-container grid gap-4 py-6">
            <AppLink
              to="/"
              onClick={() => {
                setMenuOpen(false);
              }}
            >
              Home
            </AppLink>
            <a
              href="/#portfolio"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                navigateTo('/');
                requestAnimationFrame(() => {
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                });
              }}
            >
              Projects
            </a>
            {data.toc.map((item) => (
              <button key={item.id} type="button" className="text-left" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      ) : null}

      <main id="main-content" className="lg-hero-glow pb-28 pt-24 md:pb-36 md:pt-28">
        <div className="lg-container relative z-[1]">
          <nav aria-label="Breadcrumb">
            <ol className="lg-breadcrumb">
              <li>
                <AppLink to="/">Home</AppLink>
              </li>
              <li>/</li>
              <li>
                <a
                  href="/#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                    requestAnimationFrame(() => {
                      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                    });
                  }}
                >
                  Projects
                </a>
              </li>
              <li>/</li>
              <li aria-current="page">Loggistick</li>
            </ol>
          </nav>

          <a
            href="/#portfolio"
            className="lg-back"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
              requestAnimationFrame(() => {
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
              });
            }}
          >
            ← Back to projects
          </a>

          <hr className="lg-divider" />

          <div className="lg-eyebrow">
            <span className="lg-pill">
              <IconTruck />
              {data.category}
            </span>
            <span className="lg-type mono">{data.type}</span>
          </div>

          <h1 className="lg-title">{data.title}</h1>
          <p className="lg-subtitle">{data.subtitle}</p>
          <p className="lg-summary">{data.summary}</p>

          <section className="lg-link-cards" aria-label="Project links">
            <div className="lg-link-card">
              <div>
                <p className="lg-link-label mono">Live product</p>
                <div className="lg-link-status">
                  <span className="lg-dot" />
                  {data.links.live.status}
                </div>
                <p className="lg-link-detail">{data.links.live.detail}</p>
              </div>
              <div className="lg-lock-badge">
                <IconLock />
                {data.links.live.badge}
              </div>
            </div>

            <div className="lg-link-card">
              <div>
                <p className="lg-link-label mono">Source code</p>
                <div className="lg-link-status">
                  <span className="inline-grid h-5 w-5 place-items-center rounded-full border border-white/15">
                    <IconGithub />
                  </span>
                  {data.links.source.status}
                </div>
                <p className="lg-link-detail">{data.links.source.detail}</p>
              </div>
              <div className="lg-lock-badge">
                <IconLock />
                {data.links.source.badge}
              </div>
            </div>
          </section>

          <button type="button" className="lg-read-link" onClick={() => scrollTo('overview')}>
            Read the case study
            <span aria-hidden="true">↓</span>
          </button>

          <div className="lg-toc">
            <div className="lg-toc-title" style={{ color: 'var(--lg-accent)' }}>
              <IconLayers />
              Case study
            </div>
            <nav aria-label="Case study sections">
              <ul className="lg-toc-list mono">
                {data.toc.map((item) => (
                  <li key={item.id} className={item.nested ? 'is-nested' : ''}>
                    <a
                      href={`#${item.id}`}
                      className={activeSection === item.id ? 'is-active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg-outcome">
            <p className="lg-outcome-label mono">Outcome</p>
            <div className="lg-outcome-body">
              <span style={{ color: 'var(--lg-accent)', marginTop: '0.2rem' }}>
                <IconTrend />
              </span>
              <p style={{ margin: 0 }}>{data.outcome}</p>
            </div>
          </div>

          <section id="overview" className="lg-section">
            <p className="lg-kicker mono">01 / Context</p>
            <h2>{data.context.problemTitle}</h2>
            <p>{data.context.problem}</p>
            <h3>{data.context.responseTitle}</h3>
            <p>{data.context.response}</p>
          </section>

          <section id="architecture" className="lg-section">
            <p className="lg-kicker mono">02 / Architecture</p>
            <h2>{data.architecture.title}</h2>
            <p>{data.architecture.body}</p>
            <ol className="lg-arch-list">
              {data.architecture.points.map((point, i) => (
                <li key={point}>
                  <span className="num mono">{String(i + 1).padStart(2, '0')}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </section>

          <HighLevelDesign />

          <section id="decisions" className="lg-section">
            <p className="lg-kicker mono">03 / Decisions</p>
            <h2>Hard problems, resolved deliberately.</h2>
            <div className="lg-decisions">
              {data.decisions.map((d, i) => (
                <article key={d.constraint} className="lg-decision">
                  <div>
                    <div className="num mono">{i + 1}</div>
                    <p className="label mono">Constraint</p>
                    <h3>{d.constraint}</h3>
                  </div>
                  <div>
                    <p className="label mono">Engineering decision</p>
                    <p>{d.decision}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="capabilities" className="lg-section">
            <p className="lg-kicker mono">04 / Build</p>
            <h2>What shipped</h2>
            <ul className="lg-bullet-list">
              {data.shipped.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Technology stack</h3>
            <div className="lg-stack">
              {data.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>

          <footer className="lg-footer">
            <p>© {new Date().getFullYear()} Md. Asadujjaman Mahfuz · Engineering case study recreation</p>
          </footer>
        </div>
      </main>

      <button type="button" className="lg-ask-ai" aria-label="Ask AI about this project">
        <span className="spark" aria-hidden="true">
          ✦
        </span>
        <span className="ask-copy">
          <strong>Ask AI</strong>
          <small>about this project</small>
        </span>
      </button>
    </div>
  );
}
