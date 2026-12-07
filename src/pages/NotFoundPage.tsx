import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar />
      <main className="mx-auto max-w-[760px] px-4 pt-36 pb-28 sm:px-6">
        <div className="rounded-2xl border border-[#27272A] bg-[#111114] p-8 text-center">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
            404 / Route Not Found
          </div>
          <h1 className="font-display mt-3 text-3xl font-bold text-[#FAFAFA]">Page not found</h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            The requested route does not exist in AI Agent Studio — Portfolio Suite v2.0.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-[#FAFAFA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
