export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Developer Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Classify commits into{' '}
          <span className="text-[#58a6ff]">user-facing changelogs</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your GitHub repos, let AI sort every commit into Features, Fixes, and Breaking Changes — then export a polished changelog in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $14/mo
        </a>
        <div className="mt-12 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <p className="text-[#8b949e]">$ git log --oneline v1.2.0..HEAD</p>
          <p className="mt-2"><span className="text-[#58a6ff]">✦ Feature</span>  <span className="text-[#c9d1d9]">add dark mode toggle to settings</span></p>
          <p className="mt-1"><span className="text-[#3fb950]">✔ Fix</span>     <span className="text-[#c9d1d9]">resolve race condition in auth flow</span></p>
          <p className="mt-1"><span className="text-[#f85149]">⚠ Breaking</span> <span className="text-[#c9d1d9]">rename /api/v1 endpoints to /api/v2</span></p>
          <p className="mt-1"><span className="text-[#58a6ff]">✦ Feature</span>  <span className="text-[#c9d1d9]">export changelog as Markdown or HTML</span></p>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$14</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited GitHub repos',
              'AI commit classification',
              'Manual override & editing',
              'Markdown & HTML export',
              'Slack / email delivery',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI classify commits?</h3>
            <p className="text-[#8b949e] text-sm">We analyze commit messages, PR titles, and linked issue labels using a fine-tuned language model trained on thousands of open-source changelogs. You can always override any classification manually.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which repositories are supported?</h3>
            <p className="text-[#8b949e] text-sm">Any public or private GitHub repository you have access to. We use GitHub OAuth so you stay in control of permissions — read-only access to commits is all we need.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel from your billing portal at any time with no questions asked. Your changelogs remain accessible until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#484f58]">
        © {new Date().getFullYear()} Git Changelog Classifier. All rights reserved.
      </footer>
    </main>
  )
}
