import { useEffect, useMemo, useRef, useState } from 'react';
import { navigateTo } from '../lib/navigate';
import '../styles/vanja.css';

const SLIDES = [
  {
    image: '/vanja/onboard-1.png',
    title: 'Your route today',
    body: 'See the Revelstoke stops assigned to your plow and follow them in order.',
  },
  {
    image: '/vanja/onboard-2.png',
    title: 'Clear the stop',
    body: 'Mark the driveway and walkway finished, then add a photo before the next stop.',
  },
  {
    image: '/vanja/onboard-3.png',
    title: 'Close the visit',
    body: 'The resident rates the visit after you finish. Five stars can go to Google.',
  },
];

const SEED_STOPS = [
  { id: 's1', routeId: 'route-1', order: 0, client: 'Campbell House', address: '88 Campbell Ave', city: 'Revelstoke, BC', x: 36, y: 78, status: 'pending' },
  { id: 's2', routeId: 'route-1', order: 1, client: 'Fourth Street', address: '120 4th St', city: 'Revelstoke, BC', x: 44, y: 66, status: 'pending' },
  { id: 's3', routeId: 'route-1', order: 2, client: 'Connaught', address: '166 Connaught Ave', city: 'Revelstoke, BC', x: 40, y: 54, status: 'pending' },
  { id: 's4', routeId: 'route-1', order: 3, client: 'Victoria', address: '42 Victoria Rd', city: 'Revelstoke, BC', x: 52, y: 44, status: 'pending' },
  { id: 's5', routeId: 'route-1', order: 4, client: 'Orton', address: '18 Orton Ave', city: 'Revelstoke, BC', x: 48, y: 34, status: 'pending' },
  { id: 'vanja', routeId: 'route-1', order: 5, client: 'Vanja', address: '214 Mackenzie Ave', city: 'Revelstoke, BC', x: 62, y: 24, status: 'pending' },
  { id: 's7', routeId: 'route-2', order: 0, client: 'Mackenzie South', address: '250 Mackenzie Ave', city: 'Revelstoke, BC', x: 70, y: 60, status: 'pending' },
  { id: 's8', routeId: 'route-2', order: 1, client: 'Powder Inn', address: '9 Victoria Rd', city: 'Revelstoke, BC', x: 74, y: 42, status: 'pending' },
];

const SEED_STAFF = [
  { id: 'jake', name: 'Jake Morrison', email: 'jake.morrison@blackjack.test', pin: '4821', unit: 'Plow Unit #7' },
];

function clock() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function StatusBar({ clear = false }) {
  return (
    <div className={`vj-status${clear ? ' is-clear' : ''}`}>
      <strong>09:41</strong>
      <div className="vj-status-icons">
        <img src="/vanja/signal.svg" width="20" height="16" alt="" />
        <img src="/vanja/wifi.svg" width="19" height="16" alt="" />
        <img src="/vanja/battery.svg" width="27" height="16" alt="" />
      </div>
    </div>
  );
}

function HomeBar() {
  return (
    <div className="vj-home-indicator" aria-hidden="true">
      <span />
    </div>
  );
}

function IconHome({ active }) {
  if (!active) return <img src="/vanja/home.svg" width="17.3334" height="18.1667" alt="" />;
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 19.2c1.4-3 3.8-4.4 7-4.4s5.6 1.4 7 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconList() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 7h12M8 12h12M8 17h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="4.5" cy="7" r="1" fill="currentColor" />
      <circle cx="4.5" cy="12" r="1" fill="currentColor" />
      <circle cx="4.5" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

function stopsOn(stops, routeId) {
  return stops.filter((stop) => stop.routeId === routeId).sort((a, b) => a.order - b.order);
}

function remainingBefore(stops, routeId, id) {
  const ordered = stopsOn(stops, routeId);
  const index = ordered.findIndex((stop) => stop.id === id);
  if (index < 0) return 0;
  return ordered.slice(0, index).filter((stop) => stop.status === 'pending').length;
}

export default function VanjaPage() {
  const [screen, setScreen] = useState('splash');
  const [slide, setSlide] = useState(0);
  const [role, setRole] = useState('operator');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [operator, setOperator] = useState(SEED_STAFF[0]);
  const [staff, setStaff] = useState(SEED_STAFF);
  const [stops, setStops] = useState(SEED_STOPS);
  const [activeRoute, setActiveRoute] = useState('route-1');
  const [running, setRunning] = useState(false);
  const [tab, setTab] = useState('home');
  const [customerTab, setCustomerTab] = useState('home');
  const [adminTab, setAdminTab] = useState('contracts');
  const [selectedStop, setSelectedStop] = useState(null);
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [toast, setToast] = useState('');
  const [activity, setActivity] = useState([
    'Tracking link opened',
    'Operator assigned: Jake Morrison',
  ]);
  const [finishedAt, setFinishedAt] = useState('');
  const [alerted, setAlerted] = useState(false);
  const [stars, setStars] = useState(4);
  const [chips, setChips] = useState(['On time', 'Driveway cleared']);
  const [note, setNote] = useState('The driveway was clear when I got home. Thank you.');
  const [reviews, setReviews] = useState([]);
  const [googleOpen, setGoogleOpen] = useState(false);
  const [dragId, setDragId] = useState('');
  const [contract, setContract] = useState({ client: '', address: '' });
  const [hire, setHire] = useState({ name: '', email: '' });
  const [detail, setDetail] = useState('');

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500&display=swap';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  useEffect(() => {
    if (screen !== 'splash') return undefined;
    const timer = setTimeout(() => setScreen('onboard'), 1400);
    return () => clearTimeout(timer);
  }, [screen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const stopsRef = useRef(stops);
  useEffect(() => {
    stopsRef.current = stops;
  });

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      const current = stopsRef.current;
      const next = stopsOn(current, activeRoute).find((stop) => stop.status === 'pending');
      if (!next) {
        setRunning(false);
        return;
      }
      const time = clock();
      setStops(current.map((stop) => (
        stop.id === next.id ? { ...stop, status: 'complete', finishedAt: time } : stop
      )));
      if (next.id === 'vanja') {
        setFinishedAt(time);
        setActivity((items) => [`${time} · Property cleared`, 'Operator arrived', ...items]);
      }
    }, 2600);
    return () => clearInterval(timer);
  }, [running, activeRoute]);

  const routeStops = useMemo(() => stopsOn(stops, activeRoute), [stops, activeRoute]);
  const nextStop = routeStops.find((stop) => stop.status === 'pending' || stop.status === 'issue' || stop.status === 'blocked');
  const vanjaStop = stops.find((stop) => stop.id === 'vanja');
  const doneCount = routeStops.filter((stop) => stop.status === 'complete').length;
  const operatorPoint = useMemo(() => {
    const done = routeStops.filter((stop) => stop.status === 'complete' || stop.status === 'skipped');
    if (done.length) return done[done.length - 1];
    return { x: 32, y: 88 };
  }, [routeStops]);

  function beginRoute() {
    setTab('map');
    setRunning(true);
    if (!alerted && remainingBefore(stops, activeRoute, 'vanja') === 5) {
      setAlerted(true);
      setActivity((items) => ['Proximity alert: 5 stops away', ...items]);
      setToast('Customers 5 stops ahead were notified.');
    }
  }

  function login(event) {
    event.preventDefault();
    const match = staff.find((person) => person.email.toLowerCase() === email.trim().toLowerCase());
    if (!email.trim() || !password.trim()) {
      setError('Enter the employee email and password.');
      return;
    }
    if (match && password !== match.pin && password.length < 4) {
      setError('Use the PIN created for this operator, or any password of 4 or more characters.');
      return;
    }
    setOperator(match || { ...SEED_STAFF[0], email });
    setError('');
    setRole('operator');
    setTab('home');
    setScreen('app');
  }

  function openRole(next) {
    setRole(next);
    setScreen('app');
    setSelectedStop(null);
    if (next === 'operator' && !operator) setScreen('login');
  }

  function markStop(id, status) {
    setStops((current) => current.map((stop) => (
      stop.id === id ? { ...stop, status, finishedAt: status === 'complete' ? clock() : stop.finishedAt } : stop
    )));
    if (id === 'vanja' && status === 'complete') {
      const time = clock();
      setFinishedAt(time);
      setActivity((items) => [`${time} · Property cleared`, ...items]);
    }
    if (id === 'vanja' && status !== 'complete') {
      setFinishedAt('');
      setActivity((items) => [`Status updated: ${labelFor(status)}`, ...items]);
    }
    setSelectedStop(null);
  }

  function notifyAhead() {
    const ahead = stopsOn(stops, activeRoute).filter((stop) => stop.status === 'pending').slice(0, 5);
    if (!ahead.length) {
      setToast('No upcoming stops to notify.');
      return;
    }
    setActivity((items) => ['Proximity alert: 5 stops away', ...items]);
    setAlerted(true);
    setToast(`Notified ${ahead.length} upcoming ${ahead.length === 1 ? 'stop' : 'stops'}.`);
  }

  function addContract(event) {
    event.preventDefault();
    if (!contract.client.trim() || !contract.address.trim()) return;
    const id = `c-${Date.now()}`;
    setStops((current) => [
      ...current,
      {
        id,
        routeId: 'unassigned',
        order: current.length,
        client: contract.client.trim(),
        address: contract.address.trim(),
        city: 'Revelstoke, BC',
        x: 30 + (current.length * 7) % 50,
        y: 30 + (current.length * 9) % 40,
        status: 'pending',
      },
    ]);
    setContract({ client: '', address: '' });
  }

  function dropOn(routeId, targetId) {
    setStops((current) => {
      const moving = current.find((stop) => stop.id === dragId);
      if (!moving) return current;
      const next = current.map((stop) => (
        stop.id === dragId ? { ...stop, routeId } : stop
      ));
      const lane = stopsOn(next, routeId).filter((stop) => stop.id !== dragId);
      const index = targetId ? lane.findIndex((stop) => stop.id === targetId) : lane.length;
      const placed = [...lane.slice(0, index), { ...moving, routeId }, ...lane.slice(index)];
      const orders = new Map(placed.map((stop, order) => [stop.id, order]));
      return next.map((stop) => (
        orders.has(stop.id) ? { ...stop, order: orders.get(stop.id), routeId } : stop
      ));
    });
    setDragId('');
  }

  function addStaff(event) {
    event.preventDefault();
    if (!hire.name.trim() || !hire.email.trim()) return;
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    setStaff((current) => [
      ...current,
      { id: `w-${Date.now()}`, name: hire.name.trim(), email: hire.email.trim(), pin, unit: `Plow Unit #${current.length + 7}` },
    ]);
    setHire({ name: '', email: '' });
  }

  function sendReview(event) {
    event.preventDefault();
    const entry = {
      id: `r-${Date.now()}`,
      stars,
      chips,
      note,
      client: 'Vanja',
      address: '214 Mackenzie Ave',
      internal: stars < 5,
    };
    setReviews((current) => [entry, ...current]);
    if (stars === 5) {
      setGoogleOpen(true);
      setCustomerTab('google');
      return;
    }
    setToast('Review saved for the admin feedback desk.');
    setCustomerTab('home');
  }

  const filtered = routeStops.filter((stop) => (
    `${stop.address} ${stop.client}`.toLowerCase().includes(query.trim().toLowerCase())
  ));

  return (
    <div className="vj-page">
      <div className="vj-toolbar">
        <a href="/" onClick={(event) => { event.preventDefault(); navigateTo('/'); }}>Portfolio</a>
        <div className="vj-roles" role="tablist" aria-label="App role">
          {[
            ['operator', 'Operator'],
            ['customer', 'Customer'],
            ['admin', 'Admin'],
          ].map(([id, label]) => (
            <button key={id} type="button" className={role === id && screen === 'app' ? 'is-on' : ''} onClick={() => openRole(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="vj-phone" aria-label="Black Jack snow removal">
        {screen === 'splash' && (
          <>
            <StatusBar />
            <div className="vj-body vj-splash">
              <img className="vj-glow" src="/vanja/glow.svg" alt="" />
              <img className="vj-logo-lg" src="/vanja/logo.png" width="209" height="151" alt="Black Jack Tracking" />
              <div className="vj-loading">
                <img src="/vanja/loader.png" width="32" height="32" alt="" />
                <p>Data is Loading</p>
              </div>
            </div>
            <HomeBar />
          </>
        )}

        {screen === 'onboard' && (
          <>
            <StatusBar clear />
            <div className="vj-body vj-onboard" style={{ backgroundImage: `url(${SLIDES[slide].image})` }}>
              <div className="vj-card">
                <img className="vj-logo" src="/vanja/logo.png" width="153" height="111" alt="Black Jack Tracking" />
                <div>
                  <h1>{SLIDES[slide].title}</h1>
                  <p>{SLIDES[slide].body}</p>
                  <div className="vj-dots" aria-hidden="true">
                    {SLIDES.map((item, index) => <i key={item.title} className={index === slide ? 'is-on' : ''} />)}
                  </div>
                </div>
                <div className="vj-onboard-actions">
                  <button type="button" className="vj-skip" onClick={() => setScreen('login')}>Skip</button>
                  <button
                    type="button"
                    className="vj-next"
                    aria-label="Next"
                    onClick={() => (slide === SLIDES.length - 1 ? setScreen('login') : setSlide(slide + 1))}
                  >
                    <img src="/vanja/arrow.svg" width="9.53267" height="11.5001" alt="" />
                  </button>
                </div>
              </div>
            </div>
            <HomeBar />
          </>
        )}

        {(screen === 'login' || screen === 'forgot') && (
          <>
            <StatusBar />
            <div className="vj-body vj-auth" style={{ backgroundImage: 'url(/vanja/login-bg.png)' }}>
              <form className="vj-auth-card" onSubmit={screen === 'login' ? login : (event) => { event.preventDefault(); setScreen('login'); setToast('Reset link sent.'); }}>
                <img className="vj-logo" src="/vanja/logo.png" width="153" height="111" alt="Black Jack Tracking" />
                <div>
                  <h1>{screen === 'login' ? 'Welcome to Black Jack' : 'Forgot password?'}</h1>
                  <p className="lead">
                    {screen === 'login'
                      ? 'Without authorige customer nobady is not alllow for singin'
                      : 'Enter the employee email and we will send a reset code.'}
                  </p>
                </div>
                <div className="vj-field">
                  <span>EmployeeEmail</span>
                  <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" autoComplete="username" />
                </div>
                {screen === 'login' && (
                  <div className="vj-field">
                    <span>password</span>
                    <div className="vj-pass">
                      <input
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter new password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                      />
                      <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((value) => !value)}>
                        <img src="/vanja/eye.svg" width="18" height="18" alt="" />
                      </button>
                    </div>
                  </div>
                )}
                {screen === 'login' && (
                  <div className="vj-row">
                    <label className="vj-check">
                      <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                      Remember me
                    </label>
                    <button type="button" className="vj-link" onClick={() => setScreen('forgot')}>Forgot Password?</button>
                  </div>
                )}
                {error && <p className="vj-error">{error}</p>}
                <button className="vj-btn" type="submit">{screen === 'login' ? 'Log In' : 'Send reset code'}</button>
                {screen === 'forgot' && (
                  <button type="button" className="vj-link" onClick={() => setScreen('login')}>Back to login</button>
                )}
              </form>
            </div>
            <HomeBar />
          </>
        )}

        {screen === 'app' && role === 'operator' && (
          <>
            <StatusBar />
            {tab !== 'map' && (
              <header className="vj-head">
                <div className="vj-who">
                  <div className="vj-avatar"><img src="/vanja/avatar.png" alt="" /></div>
                  <div>
                    <strong>{operator.name}</strong>
                    <span>{operator.unit}</span>
                  </div>
                </div>
                <button type="button" className="vj-bell" aria-label="Notifications" onClick={() => setToast(activity[0] || 'No new alerts')}>
                  <img src="/vanja/bell.svg" width="40" height="40" alt="" />
                </button>
              </header>
            )}
            <div className="vj-body">
              {toast && <div className="vj-toast">{toast}</div>}
              {tab === 'home' && (
                <div className="vj-pad">
                  <div className="vj-panel">
                    <h2>Today&apos;s routes</h2>
                    <p className="vj-kicker">Choose the route, then start it from the map. Stops turn green as you clear them.</p>
                  </div>
                  {['route-1', 'route-2'].map((routeId) => {
                    const lane = stopsOn(stops, routeId);
                    const cleared = lane.filter((stop) => stop.status === 'complete').length;
                    return (
                      <button key={routeId} type="button" className={`vj-route${activeRoute === routeId ? ' is-on' : ''}`} onClick={() => { setActiveRoute(routeId); setRunning(false); }}>
                        <b>{routeId === 'route-1' ? 'Route 1' : 'Route 2'}</b>
                        <small>{cleared} of {lane.length} properties cleared · {operator.unit}</small>
                      </button>
                    );
                  })}
                  <button type="button" className="vj-btn" onClick={beginRoute}>Start Route</button>
                </div>
              )}
              {tab === 'routes' && (
                <div className="vj-pad">
                  <div className="vj-panel">
                    <h2>{activeRoute === 'route-1' ? 'Route 1' : 'Route 2'}</h2>
                    <p className="vj-kicker">{doneCount} cleared · follow this order</p>
                  </div>
                  {routeStops.map((stop, index) => (
                    <button key={stop.id} type="button" className="vj-stop" onClick={() => { setTab('map'); setSelectedStop(stop.id); }}>
                      <div>
                        <b>{index + 1}. {stop.address}</b>
                        <span>{stop.client}</span>
                      </div>
                      <em className={`vj-badge ${stop.status}`}>{labelFor(stop.status)}</em>
                    </button>
                  ))}
                </div>
              )}
              {tab === 'map' && (
                <MapView
                  title="Map"
                  stops={filtered}
                  line={routeStops}
                  operatorPoint={operatorPoint}
                  query={query}
                  onQuery={setQuery}
                  zoom={zoom}
                  onZoom={setZoom}
                  selectedStop={selectedStop}
                  onSelect={setSelectedStop}
                  running={running}
                  nextStop={nextStop}
                  operator={operator}
                  onStart={beginRoute}
                  onPause={() => setRunning(false)}
                  onMark={markStop}
                  onNotify={notifyAhead}
                />
              )}
              {tab === 'profile' && (
                <ProfileList
                  name={operator.name}
                  email={operator.email}
                  roleLabel="Operator"
                  onLogout={() => { setRunning(false); setScreen('login'); }}
                  onOpen={setDetail}
                  detail={detail}
                />
              )}
            </div>
            <nav className="vj-tabs" aria-label="Operator">
              <TabButton id="home" label="Home" current={tab} onClick={setTab} icon={<IconHome active={tab === 'home'} />} />
              <TabButton id="routes" label="Routes" current={tab} onClick={setTab} icon={<IconList />} />
              <TabButton id="map" label="Map" current={tab} onClick={setTab} icon={<IconPin />} />
              <TabButton id="profile" label="Profile" current={tab} onClick={setTab} icon={<IconUser />} />
            </nav>
            <HomeBar />
          </>
        )}

        {screen === 'app' && role === 'customer' && (
          <>
            <StatusBar />
            <header className="vj-head">
              <div className="vj-who">
                <div className="vj-ico" aria-hidden="true"><IconPin /></div>
                <div>
                  <span style={{ color: '#64748b' }}>Hello,</span>
                  <strong>Vanja</strong>
                </div>
              </div>
              <button type="button" className="vj-bell" aria-label="Notifications" onClick={() => setToast(activity[0])}>
                <img src="/vanja/bell.svg" width="40" height="40" alt="" />
              </button>
            </header>
            <div className="vj-body">
              {toast && <div className="vj-toast">{toast}</div>}
              {customerTab === 'home' && (
                <CustomerHome
                  stop={vanjaStop}
                  finishedAt={finishedAt}
                  activity={activity}
                  away={remainingBefore(stops, 'route-1', 'vanja')}
                  onReview={() => setCustomerTab('review')}
                />
              )}
              {customerTab === 'map' && (
                <MapView
                  title="Live plow"
                  stops={[vanjaStop]}
                  line={[operatorPoint, vanjaStop]}
                  operatorPoint={operatorPoint}
                  query=""
                  onQuery={() => {}}
                  zoom={zoom}
                  onZoom={setZoom}
                  selectedStop={null}
                  onSelect={() => {}}
                  running={running}
                  nextStop={vanjaStop}
                  operator={operator}
                  customer
                  onStart={() => {}}
                  onPause={() => {}}
                  onMark={() => {}}
                  onNotify={() => {}}
                />
              )}
              {customerTab === 'review' && (
                <form className="vj-pad" onSubmit={sendReview}>
                  <div className="vj-panel">
                    <h2>Leave a review</h2>
                    <p className="vj-kicker">Jake Morrison cleared 214 Mackenzie Ave. How was the visit?</p>
                    <div className="vj-stars" aria-label="Star rating">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button key={value} type="button" className={value <= stars ? '' : 'is-off'} onClick={() => setStars(value)} aria-label={`${value} star`}>★</button>
                      ))}
                      <span>{stars} of 5</span>
                    </div>
                  </div>
                  <div className="vj-panel">
                    <b>Quick feedback</b>
                    <div className="vj-chips" style={{ marginTop: 10 }}>
                      {['On time', 'Driveway cleared', 'Careful', 'Friendly'].map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          className={chips.includes(chip) ? 'is-on' : ''}
                          onClick={() => setChips((current) => (
                            current.includes(chip) ? current.filter((item) => item !== chip) : [...current, chip]
                          ))}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                    <textarea className="vj-note" style={{ marginTop: 12 }} value={note} onChange={(event) => setNote(event.target.value)} />
                  </div>
                  <button className="vj-btn" type="submit">Send review</button>
                </form>
              )}
              {customerTab === 'google' && googleOpen && (
                <div className="vj-pad">
                  <div className="vj-panel">
                    <h2>Thank you</h2>
                    <p className="vj-kicker">Five stars can be shared on Google Reviews. Ratings under 5 stay with Black Jack.</p>
                  </div>
                  <a className="vj-btn" href="https://search.google.com/local/writereview" target="_blank" rel="noreferrer">Open Google Reviews</a>
                  <button type="button" className="vj-ghost" onClick={() => setCustomerTab('home')}>Back to tracking</button>
                </div>
              )}
              {customerTab === 'profile' && (
                <ProfileList
                  name="Vanja"
                  email="Vanja123@email.com"
                  roleLabel="Resident"
                  onLogout={() => { setRole('operator'); setScreen('login'); }}
                  onOpen={setDetail}
                  detail={detail}
                />
              )}
            </div>
            {customerTab !== 'map' && (
              <nav className="vj-pill-nav" aria-label="Customer">
                <TabButton id="home" label="Home" current={customerTab} onClick={setCustomerTab} icon={<IconHome active={customerTab === 'home'} />} />
                <TabButton id="map" label="Map" current={customerTab} onClick={setCustomerTab} icon={<IconPin />} />
                <TabButton id="profile" label="Profile" current={customerTab} onClick={setCustomerTab} icon={<IconUser />} />
              </nav>
            )}
            <HomeBar />
          </>
        )}

        {screen === 'app' && role === 'admin' && (
          <>
            <StatusBar />
            <div className="vj-body">
              <div className="vj-pad">
                <div className="vj-panel">
                  <h2>Black Jack desk</h2>
                  <p className="vj-kicker">Contracts, ordered routes, operator PINs, and private reviews.</p>
                </div>
                <div className="vj-subtabs">
                  {[
                    ['contracts', 'Contracts'],
                    ['routes', 'Routes'],
                    ['workforce', 'Workforce'],
                    ['feedback', 'Feedback'],
                  ].map(([id, label]) => (
                    <button key={id} type="button" className={adminTab === id ? 'is-on' : ''} onClick={() => setAdminTab(id)}>{label}</button>
                  ))}
                </div>
                {adminTab === 'contracts' && (
                  <>
                    <form className="vj-panel vj-form" onSubmit={addContract}>
                      <b>New contract</b>
                      <input placeholder="Client name" value={contract.client} onChange={(event) => setContract({ ...contract, client: event.target.value })} />
                      <input placeholder="Service address" value={contract.address} onChange={(event) => setContract({ ...contract, address: event.target.value })} />
                      <button className="vj-btn" type="submit">Add property</button>
                    </form>
                    {stops.map((stop) => (
                      <div key={stop.id} className="vj-stop">
                        <div>
                          <b>{stop.client}</b>
                          <span>{stop.address} · {stop.routeId === 'unassigned' ? 'Not on a route' : stop.routeId.replace('route-', 'Route ')}</span>
                        </div>
                      </div>
                    ))}
                  </>
                )}
                {adminTab === 'routes' && (
                  <div style={{ display: 'grid', gap: 10 }}>
                    {['unassigned', 'route-1', 'route-2'].map((routeId) => (
                      <div
                        key={routeId}
                        className="vj-panel"
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => dropOn(routeId)}
                      >
                        <b>{routeId === 'unassigned' ? 'Unassigned' : routeId === 'route-1' ? 'Route 1' : 'Route 2'}</b>
                        <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                          {stopsOn(stops, routeId).map((stop) => (
                            <div
                              key={stop.id}
                              className="vj-stop"
                              draggable
                              onDragStart={() => setDragId(stop.id)}
                              onDragOver={(event) => event.preventDefault()}
                              onDrop={(event) => { event.stopPropagation(); dropOn(routeId, stop.id); }}
                            >
                              <div>
                                <b>{stop.address}</b>
                                <span>{stop.client}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {adminTab === 'workforce' && (
                  <>
                    <form className="vj-panel vj-form" onSubmit={addStaff}>
                      <b>Register operator</b>
                      <input placeholder="Name" value={hire.name} onChange={(event) => setHire({ ...hire, name: event.target.value })} />
                      <input placeholder="Email" value={hire.email} onChange={(event) => setHire({ ...hire, email: event.target.value })} />
                      <button className="vj-btn" type="submit">Create login and PIN</button>
                    </form>
                    {staff.map((person) => (
                      <div key={person.id} className="vj-panel">
                        <b>{person.name}</b>
                        <p className="vj-kicker">{person.email}</p>
                        <p className="vj-kicker">{person.unit} · PIN {person.pin}</p>
                      </div>
                    ))}
                  </>
                )}
                {adminTab === 'feedback' && (
                  <div className="vj-panel">
                    <b>Internal reviews</b>
                    <p className="vj-kicker">Five-star reviews go to Google. Lower scores stay here.</p>
                    {reviews.filter((review) => review.internal).length === 0 && <p className="vj-kicker">No private reviews yet.</p>}
                    {reviews.filter((review) => review.internal).map((review) => (
                      <div key={review.id} style={{ marginTop: 12 }}>
                        <b>{review.stars} stars · {review.client}</b>
                        <p className="vj-kicker">{review.address}</p>
                        <p className="vj-kicker">{review.note}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <HomeBar />
          </>
        )}
      </section>
    </div>
  );
}

function labelFor(status) {
  if (status === 'complete') return 'Cleared';
  if (status === 'issue') return 'Completed with issue';
  if (status === 'skipped') return 'Skipped';
  if (status === 'blocked') return 'House not completed';
  return 'Pending';
}

function TabButton({ id, label, current, onClick, icon }) {
  return (
    <button type="button" className={current === id ? 'is-on' : ''} onClick={() => onClick(id)}>
      {icon}
      {label}
    </button>
  );
}

function MapView({
  title, stops, line, operatorPoint, query, onQuery, zoom, onZoom, selectedStop, onSelect,
  running, nextStop, operator, onStart, onPause, onMark, onNotify, customer = false,
}) {
  const active = stops.find((stop) => stop.id === selectedStop);
  return (
    <div className="vj-map">
      <img className="vj-map-photo" src="/vanja/basemap.png" alt="" style={{ transform: `scale(${zoom})` }} />
      <svg className="vj-line" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <polyline
          fill="none"
          stroke="#f5c518"
          strokeWidth="1.4"
          points={line.map((stop) => `${stop.x},${stop.y}`).join(' ')}
        />
      </svg>
      <div className="vj-op" style={{ left: `${operatorPoint.x}%`, top: `${operatorPoint.y}%` }} />
      {stops.map((stop) => (
        <button
          key={stop.id}
          type="button"
          className={`vj-pin is-${stop.status}${stop.id === 'vanja' ? ' is-focus' : ''}`}
          style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
          onClick={() => onSelect(stop.id)}
          aria-label={stop.address}
        >
          <i />
        </button>
      ))}
      <div className="vj-map-ui">
        <div className="vj-map-title">
          <h2>{title}</h2>
          {!customer && (
            <label className="vj-search">
              <span aria-hidden="true">⌕</span>
              <input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search Revelstoke" />
            </label>
          )}
        </div>
        <div className="vj-zoom">
          <button type="button" aria-label="Layers">☰</button>
          <button type="button" aria-label="Zoom in" onClick={() => onZoom(Math.min(1.6, zoom + 0.15))}>+</button>
          <button type="button" aria-label="Zoom out" onClick={() => onZoom(Math.max(1, zoom - 0.15))}>−</button>
          <button type="button" aria-label="Recenter" onClick={() => onZoom(1)}>◎</button>
        </div>
        <div className="vj-sheet">
          {active && !customer ? (
            <>
              <h3>{active.address}</h3>
              <p>{active.client}</p>
              <small>Current status: {labelFor(active.status)}</small>
              <div className="vj-actions">
                <button type="button" onClick={() => onMark(active.id, 'blocked')}>House Not Completed</button>
                <button type="button" onClick={() => onMark(active.id, 'issue')}>Completed with Issue</button>
                <button type="button" onClick={() => onMark(active.id, 'skipped')}>Skipped</button>
                <button type="button" onClick={() => onMark(active.id, 'complete')}>Mark cleared</button>
              </div>
            </>
          ) : (
            <>
              <h3>{customer ? (nextStop?.status === 'complete' ? 'Property cleared' : 'Plow on the way') : (nextStop ? (running ? 'Route in progress' : 'Route Not Finished') : 'Route finished')}</h3>
              <p>{nextStop ? `${nextStop.address}, Revelstoke, BC` : 'Every stop on this route is handled'}</p>
              <small>{operator.name}, {operator.unit}</small>
              {!customer && (
                <div className="vj-actions">
                  {!running ? (
                    <button type="button" className="vj-btn" onClick={onStart}>Start Route</button>
                  ) : (
                    <button type="button" onClick={onPause}>Pause tracking</button>
                  )}
                  <button type="button" onClick={onNotify}>Notify customers 5 stops away</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function CustomerHome({ stop, finishedAt, activity, away, onReview }) {
  const cleared = stop?.status === 'complete';
  return (
    <div className="vj-pad">
      <div className="vj-panel vj-weather">
        <h2>Weather</h2>
        <p className="vj-place">Revelstoke</p>
        <p className="vj-temp">1°</p>
        <p className="vj-kicker">❄ Cloudy</p>
        <div className="vj-stats">
          <div><span>Now</span><b>1°</b></div>
          <div><span>High</span><b>7°</b></div>
          <div><span>Low</span><b>1°</b></div>
          <div><span>Sky</span><b>Cloud</b></div>
        </div>
        <div className="vj-stats">
          <div><b>1:05 PM</b><span>Cleare</span></div>
          <div><b>Unit 7</b><span>Operator</span></div>
          <div><b>{away}</b><span>stops</span></div>
          <div><b>Away</b><span> </span></div>
        </div>
      </div>
      <div className="vj-panel">
        <div className="vj-cal-head">
          <b>Monday · Nov 19, 2026</b>
          <span aria-hidden="true">▦</span>
        </div>
        <div className="vj-days">
          {[['TUE', '18'], ['WED', '19'], ['THU', '20'], ['FRI', '21'], ['SAT', '22'], ['SUN', '23'], ['MON', '24']].map(([day, date]) => (
            <div key={day} className={date === '19' ? 'is-on' : ''}>
              <small>{day}</small>
              <b>{date}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="vj-panel">
        <p className="vj-status-line">{cleared ? 'Work finished' : 'Work pending'}</p>
        <p className="vj-kicker">
          {cleared
            ? `Driveway and walkway cleared at ${finishedAt || stop.finishedAt || '1:05 PM'}`
            : away === 0
              ? 'The plow is at your property'
              : `Plow is ${away} stops away`}
        </p>
      </div>
      <div className="vj-panel">
        <b>214 Mackenzie Ave</b>
        <p className="vj-kicker">Revelstoke, BC · Service address</p>
      </div>
      <div className="vj-panel vj-row-card">
        <div className="vj-ico">❄</div>
        <div>
          <b>Jake Morrison</b>
          <p className="vj-kicker">Plow Unit #7</p>
        </div>
      </div>
      <div className="vj-panel">
        <b>Activity</b>
        <ul className="vj-note-list">
          {activity.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      {cleared && <button type="button" className="vj-btn dark" onClick={onReview}>Leave a review</button>}
    </div>
  );
}

function ProfileList({ name, email, roleLabel, onLogout, onOpen, detail }) {
  const items = [
    ['My Profile', 'Name, property, contact details', 'profile'],
    ['Settings', 'Notifications & tracking preferences', 'settings'],
    ['Terms and Conditions', 'Service agreement', 'terms'],
    ['Privacy Policy', 'How we use your data', 'privacy'],
    ['FAQ', 'Common questions', 'faq'],
  ];
  if (detail) {
    return (
      <div className="vj-pad">
        <button type="button" className="vj-back" onClick={() => onOpen('')}>Back</button>
        <div className="vj-panel">
          <h2>{items.find((item) => item[2] === detail)?.[0] || 'Profile'}</h2>
          <p className="vj-kicker">
            {detail === 'profile' && `${name} · ${email} · ${roleLabel}`}
            {detail === 'settings' && 'Proximity texts are sent when the plow is 5 stops away. Location is used only during an active route.'}
            {detail === 'terms' && 'Service covers the driveway and walkway listed on the contract. Obstructions can be logged as not completed.'}
            {detail === 'privacy' && 'Live location is shown to the household on the tracking link for the active visit, then dropped from the customer view.'}
            {detail === 'faq' && 'A parked car can be marked House Not Completed. The office sees that status on the route.'}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="vj-pad vj-menu" style={{ paddingBottom: 96 }}>
      <div className="vj-panel" style={{ textAlign: 'center' }}>
        <div className="vj-ico" style={{ margin: '0 auto 8px', width: 64, height: 64, borderRadius: 32, fontSize: 24 }}>{name.slice(0, 1)}</div>
        <b>{name}</b>
        <p className="vj-kicker">{email}</p>
        <p className="vj-status-line">{roleLabel}</p>
      </div>
      {items.map(([title, copy, id]) => (
        <button key={id} type="button" onClick={() => onOpen(id)}>
          <div className="vj-ico"><IconPin /></div>
          <div>
            <b>{title}</b>
            <small>{copy}</small>
          </div>
        </button>
      ))}
      <button type="button" className="danger" onClick={onLogout}>
        <div className="vj-ico">↪</div>
        <div>
          <b>Log out</b>
          <small>End this tracking session</small>
        </div>
      </button>
    </div>
  );
}
