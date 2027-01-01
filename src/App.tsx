import { useEffect, useState } from 'react';
import { KhanavaliWebsite } from './components/pages/KhanavaliWebsite';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Language } from './data/khanavaliContent';
import {
  checkAdminSession,
  getInitialCachedSiteData,
  loadSiteData,
  pruneExpiredOffers,
  SiteData,
} from './data/siteStore';

function isHiddenAdminUrl(): boolean {
  const hash = window.location.hash;
  const params = new URLSearchParams(window.location.search);
  return hash === '#/admin' || params.get('portal') === 'sdb-admin';
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem('sdb-language') === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });
  const [siteData, setSiteData] = useState<SiteData>(() => getInitialCachedSiteData());
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => isHiddenAdminUrl());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = isAdminRoute ? 'en' : lang;
    try {
      localStorage.setItem('sdb-language', lang);
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }, [lang, isAdminRoute]);

  useEffect(() => {
    loadSiteData().then(setSiteData);
    checkAdminSession().then(setIsAuthenticated);

    const onHashOrPop = () => {
      setIsAdminRoute(isHiddenAdminUrl());
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);

    // Auto-remove expired offers on the live site every 30s
    const timer = setInterval(() => {
      setSiteData((prev) => {
        const { active, expiredIds } = pruneExpiredOffers(prev.offers);
        return expiredIds.length > 0 ? { ...prev, offers: active } : prev;
      });
    }, 30000);

    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
      clearInterval(timer);
    };
  }, []);

  const exitAdminToPublic = () => {
    window.history.replaceState(null, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    if (!isAuthenticated) {
      return (
        <AdminLogin
          onSuccess={() => setIsAuthenticated(true)}
          onExit={exitAdminToPublic}
        />
      );
    }
    return (
      <AdminDashboard
        siteData={siteData}
        setSiteData={setSiteData}
        onExitToSite={exitAdminToPublic}
        onLoggedOut={() => setIsAuthenticated(false)}
      />
    );
  }

  return <KhanavaliWebsite lang={lang} setLang={setLang} siteData={siteData} />;
}

export default App;
