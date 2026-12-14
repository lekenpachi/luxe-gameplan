const Step = ({ n, title, who, tldr, why, children }: { n: string; title: string; who: string; tldr: string; why: string; children: React.ReactNode }) => (
  <section className="hb-step">
    <div className="hb-n">{n}</div>
    <div className="hb-body">
      <p className="pl-tag">{who}</p>
      <h2>{title}</h2>
      <p className="hb-tldr"><span>TL;DR</span>{tldr}</p>
      <p className="hb-why"><b>Why it matters:</b> {why}</p>
      <div className="hb-actions">{children}</div>
    </div>
  </section>
)

export default function Hub() {
  return (
    <main className="pl hb">
      <header className="hb-hero">
        <p className="pl-eyebrow">LUXE Marketing · For Chase</p>
        <h1>Everything built so far</h1>
        <p className="pl-lead">You asked me to execute, so here&rsquo;s everything I&rsquo;ve built for the marketing department, in the order to look at it. About 10 minutes end to end. What I need from you is at the bottom.</p>
      </header>

      <Step n="1" title="The game plan" who="Executive eyes only"
        tldr="How the marketing department is structured, who owns what, how every talent moves through it, and how we measure results."
        why="It's the blueprint. Everything else on this page follows from it.">
        <a className="pl-btn" href="/">Open the game plan</a>
      </Step>

      <Step n="2" title="The dashboard" who="Where we run everything"
        tldr="One place for every talent, task, approval, daily report and step-by-step guide. Work stops getting lost in texts."
        why="You can see what marketing is doing on any day without asking anyone. Nothing closes without a second set of eyes.">
        <video className="pl-video hb-video" controls preload="metadata" poster="/media/poster.jpg" playsInline><source src="/media/walkthrough.mp4" type="video/mp4" /></video>
        <p className="pl-mut pl-small">The tour above takes under 2 minutes. Your login comes as an email invite from Danny.</p>
        <a className="pl-btn ghost" href="https://argente-alpha.vercel.app" target="_blank" rel="noopener noreferrer">Open the dashboard</a>
      </Step>

      <Step n="3" title="The team game plan" who="For Kayleigh and Alex"
        tldr="The same plan, written for the team: their lanes, their guides, and what's expected of them each week."
        why="It's what gets the team working the new way. They study it by Wednesday and check in on Friday.">
        <a className="pl-btn ghost" href="https://luxe-team.vercel.app" target="_blank" rel="noopener noreferrer">Open the team game plan</a>
        <p className="pl-mut pl-small">It has its own passcode, separate from this one. Danny can send it.</p>
      </Step>

      <Step n="4" title="The kickoff slides" who="The team kickoff meeting"
        tldr="11 slides that walk the team through the new structure, the dashboard and this week's homework."
        why="It's how the team moves onto the new system. The Meta slides stay locked for the team until you approve the test.">
        <a className="pl-btn ghost" href="/media/kickoff-slides.pdf" target="_blank" rel="noopener noreferrer">View the slides (PDF)</a>
      </Step>

      <Step n="5" title="The Meta ads brief" who="For your decision"
        tldr="What's working in a competitor's Meta ads, and our plan to test it: a small capped budget, and ads that send people to her Instagram, never OnlyFans."
        why="You asked for Meta ads. This is how we run them without putting accounts at risk. It stays internal.">
        <a className="pl-btn" href="/media/meta-brief.pdf" target="_blank" rel="noopener noreferrer">Read the brief (PDF)</a>
      </Step>

      <section className="hb-ask">
        <p className="pl-eyebrow">What I need from you</p>
        <ol>
          <li><b>A green light on the game plans:</b> the executive game plan and the team game plan, so the department runs the way they lay out.</li>
          <li><b>A green light on the dashboard,</b> so we run everything on it and move the team over this week.</li>
          <li><b>Your thoughts on the Meta ads brief.</b> If you want us to run the test, a YES with the talent, the budget (I recommend $20 a day, capped at $280), and her main or a secondary account.</li>
        </ol>
        <p className="pl-mut">If you want your own dashboard login, send me the email you&rsquo;d like to use.</p>
        <p className="pl-mut">Reply in the chat or text me. Questions about any of it, just ask. &mdash; Danny</p>
      </section>
    </main>
  )
}
