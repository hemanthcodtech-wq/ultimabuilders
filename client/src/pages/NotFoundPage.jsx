import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | ULTIMA BUILDERS</title>
      </Helmet>
      <section className="min-h-[80vh] flex items-center justify-center bg-[#FAF8F2] px-6 pt-24">
        <div className="text-center max-w-lg space-y-5">
          <p className="font-nav text-xs uppercase tracking-[0.28em] text-[#C5A46D]">404 ERROR</p>
          <h1 className="font-editorial text-6xl text-[#12372A]">Page Not Found</h1>
          <p className="text-sm text-[#252A28]/75">
            The architectural blueprint you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-block px-7 py-3.5 bg-[#12372A] text-[#FAF8F2] font-nav text-xs uppercase tracking-wider"
          >
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
}
