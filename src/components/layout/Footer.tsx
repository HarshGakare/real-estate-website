import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-800 text-ink-100">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-display text-xl font-medium text-white">Haven &amp; Co.</span>
            <p className="mt-3 max-w-xs text-sm text-ink-400">
              Finding the right place shouldn&apos;t feel like a search — it should feel like
              coming home.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brass-400">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-ink-100 hover:text-white">
                  All Listings
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-ink-100 hover:text-white">
                  Our Agents
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-brass-400">
              Contact
            </h4>
            <p className="mt-3 text-sm text-ink-100">Have a question about a listing?</p>
            <p className="text-sm text-ink-400">Reach out directly from any property page.</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-ink-400">
          © {new Date().getFullYear()} Haven &amp; Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
