import { navigateTo } from '../lib/navigate';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer relative overflow-hidden">
      <section className="footer-brand relative">
        <button
          id="back-to-top"
          type="button"
          className="footer-top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img
            src="/images/footer/arrow-up.svg"
            alt=""
            width="20"
            height="20"
            className="footer-top-arrow"
          />
        </button>
        <h2 className="footer-mega-name select-none" aria-hidden="true">
          ASADUJJAMAN
        </h2>
        <div className="footer-brand-fade" aria-hidden="true" />
      </section>

      <div className="footer-copy-bar">
        <p>
          © All rights reserved by Asadujjaman Mahfuz{' '}
          <span id="year" className="sr-only">
            {year}
          </span>
        </p>
        <a
          href="/my-preparation"
          className="footer-prep-btn"
          onClick={(event) => {
            event.preventDefault();
            navigateTo('/my-preparation');
          }}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z"
            />
          </svg>
          My Preparation
        </a>
      </div>
    </footer>
  );
}