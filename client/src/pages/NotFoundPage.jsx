import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | ULTIMA BUILDERS</title>
      </Helmet>
      <section className="min-h-[80vh] flex items-center justify-center bg-[#F7F7F9] px-6 pt-24">
        <div className="text-center max-w-lg space-y-5">
          <p className="font-nav text-xs uppercase tracking-[0.28em] text-[#C9A66B]">404 ERROR</p>
          <h1 className="font-editorial text-6xl text-[#111133]">Page Not Found</h1>
          <p className="text-sm text-[#252A28]/75">
            The architectural blueprint you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-block px-7 py-3.5 bg-[#111133] text-[#F7F7F9] font-nav text-xs uppercase tracking-wider"
          >
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
}
