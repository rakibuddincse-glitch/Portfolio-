import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-6 font-sans">
      <div className="text-center max-w-md rounded-2xl border border-border bg-surface p-10 shadow-sm">
        <p className="text-xs font-mono text-primary uppercase tracking-widest mb-2">Error 404</p>
        <h1 className="font-display text-5xl font-bold mb-3">Page not found</h1>
        <p className="text-sm text-muted-foreground mb-7">
          The requested path <code className="font-mono text-foreground">{location.pathname}</code> does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-mono font-medium hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to portfolio
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
