import { useEffect, useState } from 'react';
import { navigateTo } from '../lib/navigate';

// SHA-256 of the allowed username and password. Only the hashes ship in the bundle.
const USER_HASH = '08729c954a7ba7f6f46e9dc7d76fd973f3e3467410bbdda0dfbf96d896c4139a';
const PASS_HASH = 'd3cb43e798e27483e8834ed8d5b33aff0c9292b070655f20adbd35a69e1f7ebc';
const SESSION_KEY = 'prep-unlocked';

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function goHome(event) {
  event.preventDefault();
  navigateTo('/');
}

function LoginForm({ onUnlock }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const [u, p] = await Promise.all([sha256(username.trim()), sha256(password)]);
    setBusy(false);
    if (u === USER_HASH && p === PASS_HASH) {
      sessionStorage.setItem(SESSION_KEY, '1');
      onUnlock();
    } else {
      setError('Wrong username or password.');
      setPassword('');
    }
  }

  const field =
    'w-full rounded-lg bg-[#1a1d21] border border-[#3a3d42] px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-[#FF8D5E] transition-colors';

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl bg-[#212428] p-8 shadow-2xl border border-[#2d3035]">
      <h1 className="text-2xl font-semibold text-white mb-1">My Preparation</h1>
      <p className="text-sm text-gray-400 mb-6">Private area. Please sign in.</p>

      <label className="block text-sm text-gray-300 mb-2" htmlFor="prep-user">Username</label>
      <input
        id="prep-user"
        className={`${field} mb-4`}
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <label className="block text-sm text-gray-300 mb-2" htmlFor="prep-pass">Password</label>
      <input
        id="prep-pass"
        type="password"
        className={`${field} mb-2`}
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <p className="min-h-[1.25rem] text-sm text-[#ff6b6b] mb-4" role="alert">{error}</p>

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg py-3 font-medium text-white bg-gradient-to-r from-[#ff8d5e] to-[#ff6b6b] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
      >
        {busy ? 'Checking…' : 'Sign in'}
      </button>

      <a href="/" onClick={goHome} className="block text-center text-sm text-gray-400 hover:text-[#FF8D5E] mt-5">
        ← Back to portfolio
      </a>
    </form>
  );
}

function PreparationContent({ onLock }) {
  return (
    <div className="fixed inset-0 flex flex-col bg-[#1a1d21]">
      <div className="flex items-center justify-between gap-4 px-4 py-2 border-b border-[#2d3035] bg-[#212428]">
        <a href="/" onClick={goHome} className="text-sm text-gray-400 hover:text-[#FF8D5E]">
          ← Back to portfolio
        </a>
        <span className="text-sm font-medium text-white">My Preparation</span>
        <button
          type="button"
          onClick={onLock}
          className="rounded-full border border-[#ff8d5e]/60 px-4 py-1.5 text-sm text-[#FF8D5E] hover:bg-[#ff8d5e]/10 cursor-pointer"
        >
          Sign out
        </button>
      </div>
      <iframe
        src="/prep/index.html"
        title="আসাদ সলিউশন: সরকারি চাকরির প্রস্তুতি"
        className="flex-1 w-full border-0 bg-white"
        allow="autoplay"
      />
    </div>
  );
}

export default function PreparationPage() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = 'My Preparation | Md. Asadujjaman Mahfuz';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function lock() {
    sessionStorage.removeItem(SESSION_KEY);
    setUnlocked(false);
  }

  return (
    <main className="min-h-screen bg-[#1a1d21] flex items-center justify-center px-6 py-16">
      {unlocked ? <PreparationContent onLock={lock} /> : <LoginForm onUnlock={() => setUnlocked(true)} />}
    </main>
  );
}
