import Link from 'next/link';

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-glassBorder/70 bg-white/10 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link className="text-lg font-black tracking-tight" href="/">
          Gifty Gets
        </Link>
        <div className="hidden items-center gap-6 text-sm sm:flex">
          <Link className="text-cyan" href="#features">
            Features
          </Link>
          <Link className="text-cyan" href="/use-cases">
            Use cases
          </Link>
          <Link className="text-cyan" href="/enterprise">
            For enterprise
          </Link>
          <Link className="text-cyan" href="/pricing">
            Pricing
          </Link>
          <Link className="text-cyan" href="/auth/signin">
            Login
          </Link>
          <Link className="text-cyan" href="/auth/signin">
            Sign up for free
          </Link>
        </div>
      </nav>
    </header>
  );
}
