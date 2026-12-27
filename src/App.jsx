import { useEffect, useState } from 'react';
import { getPath } from './lib/navigate';
import HomePage from './pages/HomePage';
import LoggistickPage from './pages/LoggistickPage';
import ServicePage from './pages/ServicePage';
import ProjectPage from './pages/ProjectPage';
import VanjaPage from './pages/VanjaPage';
import PreparationPage from './pages/PreparationPage';

export default function App() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const onPop = () => setPath(getPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (path === '/my-preparation') {
    return <PreparationPage />;
  }

  if (path === '/projects/loggistick') {
    return <LoggistickPage />;
  }

  if (path === '/projects/vanja') {
    return <VanjaPage />;
  }

  if (path.startsWith('/projects/')) {
    return <ProjectPage path={path} />;
  }

  if (path.startsWith('/services/')) {
    return <ServicePage slug={path.slice('/services/'.length)} />;
  }

  return <HomePage />;
}
