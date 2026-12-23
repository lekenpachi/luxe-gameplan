import SignOff from './SignOff'

const Flag = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <div className="pl-flag"><p className="pl-flag-t"><span aria-hidden>⚠️</span>{t}</p><div>{children}</div></div>
)
const Gate = ({ n, q }: { n: string; q: string }) => (
  <a href="#signoff" className="pl-gatechip"><span aria-hidden>✅</span><b>Sign-off {n}:</b> {q}</a>
)
const Sec = ({ id, n, kicker, title, lead, children }: { id: string; n: string; kicker: string; title: string; lead?: string; children: React.ReactNode }) => (
  <section id={id} className="pl-sec">
    <div className="pl-sec-head"><p className="pl-eyebrow"><span className="pl-num">{n}</span>{kicker}</p><h2>{title}</h2>{lead && <p className="pl-lead">{lead}</p>}</div>
    {children}
  </section>
)

const FLOW: [string, string, string][] = [
  ['Proposed', 'Anyone', 'A task is proposed with an owner, a due date and “Done when”: what counts as finished.'],
  ['Approved', 'An admin', 'Approve it, or send it back with a note.'],
  ['In progress', 'The owner', 'Doing, or Blocked with a reason. Blocked work shows on the Overview.'],
  ['Ready for review', 'The owner', 'Finished work comes back with notes for the admin.'],
  ['Done', 'An admin', 'Checked against “Done when” and signed off, with who and when on record.'],
]
const FLOW_SHOTS: [string, string, string][] = [
  ['approvals', 'Approvals', 'Proposed work waits for an admin. Approve or send back in one tap.'],
  ['taskform', 'The task', 'Each task says who owns it, when it’s due and what “done” means.'],
  ['review', 'Ready for review', 'Finished work is checked before it’s marked done. Only admins can close a task.'],
]

const SHOTS: [string, string, string][] = [
  ['overview', 'Overview', 'The Monday numbers, what’s overdue or blocked, talent at risk and today’s reports, at a glance.'],
  ['talent', 'Talent', 'Service level, stage, last contact and next check-in for every talent. Overdue check-ins turn red.'],
  ['record', 'Talent records', 'Starting numbers, latest numbers and notes to Sales live on each talent.'],
  ['onboarding', 'Onboarding', 'Every signing against the 24-hour and 72-hour checkpoints.'],
  ['brands', 'Brand deals', 'Each pitch from research to signed, with leadership review built in.'],
  ['content', 'Content', 'Requested, received, ready, posted: the handoff from Kayleigh to Alex.'],
  ['reports', 'Daily reports', 'Five lines from everyone by 5 PM PT.'],
  ['playbooks', 'Playbooks', 'Our approved strategies only, grouped by type.'],
  ['guides', 'Guides', 'Every guide, step by step, where the team works, including how tasks move and tips for using the dashboard.'],
  ['settings', 'Settings', 'Admins change dropdowns, rules and menu names themselves, no developer needed.'],
]

export default function PlanContent() {
  return (
    <main className="pl">
      <nav className="pl-nav" aria-label="Sections">
        <span className="pl-brand">LUXE <i>Marketing</i></span>
        <div>
          <a href="#read">Read</a><a href="#structure">Structure</a><a href="#runs">How it runs</a><a href="#demo">Dashboard</a><a href="#launch">Launch</a><a href="#growth">Growth</a><a href="#flags">Flags</a><a href="#signoff" className="pl-nav-cta">Sign off</a>
        </div>
      </nav>

      <header className="pl-hero">
        <p className="pl-eyebrow">Luxe Marketing · Confidential</p>
        <h1>The Marketing Department<br /><em>Game Plan</em></h1>
        <p className="pl-lead">Luxe has the people to run a real marketing department. This plan gives it the structure, one shared process, and one place to run it all.</p>
        <p className="pl-mut">Prepared by Danny, Interim CMO · December 2026</p>
        <div className="pl-hero-cta"><a className="pl-btn" href="#read">Read the plan</a><a className="pl-btn ghost" href="#demo">Watch the demo</a></div>
        <div className="pl-three">
          <div><span className="pl-num">01</span><b>My read</b><p>Is my read of where we stand correct?</p></div>
          <div><span className="pl-num">02</span><b>The structure</b><p>Can I organize the department this way?</p></div>
          <div><span className="pl-num">03</span><b>The green light</b><p>Can we start executing?</p></div>
        </div>
        <p className="pl-mut pl-small">Three decisions, made at the bottom of this page. Once they&rsquo;re approved, every task after that is approved inside the dashboard.</p>
      </header>

      <Sec id="read" n="01" kicker="Where we stand" title="My read" lead="Marketing has capable people and no system. Over the past week I worked alongside the onboarding lead, Kayleigh and Alex, learned what each does day to day, and traced how talent move from signing to support.">
        <div className="pl-grid2">
          {[
            ['The first days set the tone.', 'Reaching out quickly and showing progress from day one tells talent we’re already working on their growth, so they feel supported from the start.'],
            ['Strategy isn’t connected to execution.', 'Good recommendations get made, but there’s no set route to someone acting on them, and no check on whether they worked.'],
            ['We have execution capacity, but no marketing lane for it.', 'Alex’s team can run accounts, but most of its time goes to iCheck.'],
            ['We don’t measure results.', 'No shared numbers, no central task list, no record of what talent put in place or what changed.'],
            ['We advise, but we don’t operate.', 'We clean up talent’s main accounts but don’t post on them. The agencies we compete with do both.'],
            ['Account access is informal.', 'Logins and verification codes move through texts. That’s slow, and it isn’t secure.'],
            ['Retention is where we win or lose talent.', 'Most talent we lose leave after experiencing our services. Keeping them heard, answered quickly and seeing results protects revenue as much as new traffic.'],
          ].map(([h, p]) => <div key={h} className="pl-card"><b>{h}</b><p>{p}</p></div>)}
          <div className="pl-card pl-accent"><b>The bottom line</b><p>If Luxe wants to compete with the top agencies, a full-service marketing department isn&rsquo;t optional. The rest of this plan is how I&rsquo;ll build it.</p></div>
        </div>
        <Gate n="1" q="Is this read correct?" />
      </Sec>

      <Sec id="structure" n="02" kicker="How the department is organized" title="The structure" lead="I lead the department and set its strategy. Three arms report to me, each with one job.">
        <div className="pl-org">
          <div className="pl-org-lead"><b>Danny · Strategy and leadership</b><span>Sets priorities, reviews all work, holds every arm to the standard</span></div>
          <div className="pl-org-arms">
            <div><b>Onboarding</b><i>To be confirmed</i><span>Logs every signing and hands talent to Kayleigh within 24 hours</span></div>
            <div><b>Social media consultant</b><i>Kayleigh</i><span>The talent relationship, cleanup, niches, content direction and brand deals</span></div>
            <div><b>Operations</b><i>Alex</i><span>Runs the accounts we run: setup, posting, streaming, iCheck placement</span></div>
          </div>
          <div className="pl-org-base">Every step is logged in the dashboard</div>
        </div>

        <h3>What I bring</h3>
        <p>Most agencies split this work across a strategist, a designer and an operations lead. I cover all three, so strategy, creative and systems come from one place and stay aligned.</p>
        <div className="pl-grid3">
          {[
            ['Marketing strategy and consulting', 'I diagnose what’s working and what isn’t, then build the plan to fix it. This plan is that work.'],
            ['Social media and content', 'I set the direction for every talent: niche, positioning, content and funnels. Every recommendation runs through me.'],
            ['Design and web', 'I’ve designed and built websites for dozens of businesses through my own studio. The recruiting site, ads and link pages get built in-house.'],
            ['Operations and systems', 'I build the processes and guides that make the work repeatable, and I’ve set the department up on Argenté, the operations platform I developed independently through my company, FerroPixel.'],
            ['Leadership and management', 'I put each person where they’ll succeed, train them, and hold them to the standard.'],
          ].map(([h, p]) => <div key={h} className="pl-card"><b>{h}</b><p>{p}</p></div>)}
          <div className="pl-card pl-accent"><b>Already done</b><p>Before asking for approval, I diagnosed the department, designed this structure, set the department up on the dashboard and wrote every guide.</p></div>
        </div>
        <div className="pl-table">
          <div className="pl-tr pl-th"><span>When</span><span>What leadership gets from me</span></div>
          {[
            ['Every weekday', 'I review every report and send a short update by 6 PM PT: what moved, what’s blocked, what needs a decision.'],
            ['Every Monday', 'The scoreboard: five numbers, growth against starting numbers, what changed, and next week’s priorities.'],
            ['Every week', 'A check-in with each arm to review their work and fix what isn’t working.'],
            ['Every new plan', 'A review of each talent plan before it goes out, within one business day.'],
            ['Every 30 days', 'A review of each talent against their starting numbers, with a service-level recommendation.'],
            ['Ongoing', 'The guides, tracking, and the inbound recruiting site and ads, built and kept current.'],
          ].map(([a, b]) => <div key={a} className="pl-tr"><span>{a}</span><span>{b}</span></div>)}
        </div>

        <blockquote className="pl-quote"><b>Kayleigh advises on accounts the talent runs. Alex runs accounts we run.</b><span>The platform doesn&rsquo;t decide who owns a task; who&rsquo;s hands-on does. Whoever runs an account also owns its links and its place in the funnel.</span></blockquote>

        <Flag t="Alex's time (pending confirmation)">My understanding from Chase is that Alex splits his time roughly 50/50, half on iCheck and half on marketing. iCheck work stays as it is; this plan only draws on the marketing half. Please confirm the split.</Flag>

        <h3>Service levels</h3>
        <p>Every talent gets onboarding and the consultant treatment. Operations work goes to the talent who matter most to revenue, until the department has the capacity to offer it more widely. Talent Chase sees strong potential in can move up a level before their earnings catch up, so new talent with real upside get the support to get there.</p>
        <div className="pl-grid3 pl-tiers">
          <div className="pl-card"><span className="pl-tag">Standard</span><b>Every talent</b><p>Onboarding, account cleanup and positioning, niche and content direction, regular check-ins with before-and-after tracking.</p></div>
          <div className="pl-card"><span className="pl-tag">Priority</span><b>Higher earners, talent we most want to keep, and high-potential talent</b><p>Standard, plus Alex sets them up on new and underused platforms, which they post on themselves.</p></div>
          <div className="pl-card pl-accent"><span className="pl-tag">Top</span><b>Our highest earners</b><p>Priority, plus Alex&rsquo;s team posts for them on the platforms we run.</p></div>
        </div>
        <div className="pl-decision"><p className="pl-flag-t"><span aria-hidden>🔷</span>Decision for leadership: who sits at each level</p><p>It&rsquo;s a revenue call, so it&rsquo;s yours. I&rsquo;ll bring a recommended list once the active talent list is in.</p></div>
        <Gate n="2" q="Can I organize the department this way?" />
      </Sec>

      <Sec id="runs" n="03" kicker="Execution" title="How it runs" lead="Every talent goes through the same steps in the same order, and every step is logged in the dashboard. If it isn't in the dashboard, it isn't in the system.">
        <ol className="pl-steps">
          {[
            ['Signing day', 'Onboarding', 'Sends the onboarding questionnaire and logs the signing with the time it happened.'],
            ['Within 24 hours', 'Onboarding to Kayleigh', 'The answers go to Kayleigh, and Kayleigh makes first contact.'],
            ['Within 72 hours', 'Kayleigh, reviewed by me', 'A written plan: cleanup, niche, content direction, first priorities. Starting numbers recorded.'],
            ['Service level set', 'Me, approved by leadership', 'Priority and Top talent go to Alex.'],
            ['Operations', 'Alex', 'Sets up accounts on new platforms and, for Top talent, posts on the accounts we run.'],
            ['Ongoing check-ins', 'Kayleigh', 'Each logged with the next date, what the talent put in place, and what changed.'],
            ['30-day review', 'Me', 'Results against starting numbers, the plan adjusted, the service level reviewed.'],
          ].map(([h, who, p]) => <li key={h}><b>{h}</b><i>{who}</i><p>{p}</p></li>)}
        </ol>
        <div className="pl-grid2">
          <div className="pl-card"><b>Prioritize, then close the loop</b><p>Each plan leads with the few changes that matter most. At every check-in we log what was adopted, how consistently they&rsquo;re posting, and what moved.</p></div>
          <div className="pl-card"><b>Content handoff</b><p>Kayleigh gets content from talent and logs it; Alex posts from what&rsquo;s marked ready. Requests run through the dashboard, not group chats.</p></div>
          <div className="pl-card"><b>Working with Sales</b><p>Marketing brings more fans to each talent&rsquo;s page and keeps talent with Luxe; Sales turns those fans into revenue. Positioning changes go to Sales, Sales confirms our numbers every Monday, and warning signs travel both ways.</p></div>
          <div className="pl-card"><b>Keeping talent</b><p>Talent messages are answered the same business day. A talent who goes quiet, misses two check-ins or raises a complaint is marked At risk, and a team member follows up within one business day.</p></div>
          <div className="pl-card"><b>Escalation</b><p>No action after two check-ins comes to me. Still stuck, it goes to Charity.</p></div>
          <div className="pl-card"><b>Daily rhythm</b><p>Everyone files a five-line report by 5 PM PT. I review them, send leadership a short update, and send a scoreboard every Monday.</p></div>
        </div>
        <div className="pl-card pl-accent" style={{ marginTop: 14 }}><b>One version of the truth</b><p>This game plan, the team&rsquo;s game plan, the dashboard and its guides, and any meeting notes, scripts or slides always match. When something changes in one of them, whether leadership or the team makes the change, it&rsquo;s updated in all of them the same day.</p></div>
      </Sec>

      <Sec id="measure" n="04" kicker="Results, not activity" title="How we measure it" lead="Leadership sees five numbers every Monday, plus growth against starting numbers for the talent we work with, so work a tracking link can’t capture still counts. Behind them, each arm tracks its own in the dashboard.">
        <div className="pl-kpis">
          {[['Talent with a current plan', 'Updated in the last 14 days'], ['Hours to first contact', 'Signing to first message'], ['Talent lost', 'This week, with the reason'], ['Total subs', 'Logged every Monday, with subs on our links'], ['Attributed revenue', 'Not tracked yet']].map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
        </div>
        <div className="pl-table">
          <div className="pl-tr pl-th"><span>Arm</span><span>What it tracks</span></div>
          <div className="pl-tr"><span>Onboarding</span><span>Hours from signing to handoff; questionnaire completion; signings logged the same day</span></div>
          <div className="pl-tr"><span>Social media consultant</span><span>Roster with a current plan; check-ins on time; recommendations adopted; 30-day growth against starting numbers; reply time; brand deals pitched and closed</span></div>
          <div className="pl-tr"><span>Operations</span><span>Accounts set up; posts per week; traffic and subscribers through tracking links; stream hours against plan; iCheck placements; account health</span></div>
        </div>
        <Flag t="Work that can't carry a tracking link">Much of Kayleigh&rsquo;s work happens on accounts talent run themselves. Top talent put their own tracked link where the platform allows it, like their Twitter bio, but most of that work can&rsquo;t carry a tracking link. That doesn&rsquo;t mean it isn&rsquo;t bringing in subscribers. We measure it with before-and-after snapshots: starting numbers at onboarding, compared at every check-in and at 30 days.</Flag>
      </Sec>

      <Sec id="demo" n="05" kicker="Where the department runs" title="The dashboard" lead="One place for every talent, task, approval and report. Here's a quick tour.">
        <video className="pl-video" controls preload="metadata" poster="/media/poster.jpg" playsInline><source src="/media/walkthrough.mp4" type="video/mp4" /></video>
        <h3>How a task moves</h3>
        <p>Leadership approves what gets done, and signs off that it got done. Every task follows the same five steps.</p>
        <ol className="pl-flow">
          {FLOW.map(([t, who, c]) => <li key={t}><b>{t}</b><span className="pl-tag">{who}</span><p>{c}</p></li>)}
        </ol>
        <div className="pl-shots">
          {FLOW_SHOTS.map(([f, t, c]) => (
            <figure key={f} className="pl-shot"><img src={`/media/${f}.jpg`} alt={`${t} screen`} loading="lazy" /><figcaption><b>{t}</b><span>{c}</span></figcaption></figure>
          ))}
        </div>
        <h3>Everything else, in one place</h3>
        <div className="pl-shots">
          {SHOTS.map(([f, t, c]) => (
            <figure key={f} className="pl-shot"><img src={`/media/${f}.jpg`} alt={`${t} screen`} loading="lazy" /><figcaption><b>{t}</b><span>{c}</span></figcaption></figure>
          ))}
        </div>
        <p className="pl-mut pl-small">Shown with sample talent.</p>
      </Sec>

      <Sec id="launch" n="06" kicker="No long roadmap" title="Launch sequence" lead="Once we have the green light, we work through these steps in order, and each one sets up the next.">
        <ol className="pl-launch">
          {['Leadership confirms the active talent list.', 'Every talent goes into the dashboard, with a service level once approved.', 'The team gets the walkthrough video and the written guides.', 'Kayleigh updates every talent: last check-in, content sheet, niche, starting numbers, next check-in.', 'The onboarding questionnaire and steps are finalized and tied to the dashboard.', 'Alex sets up approved new accounts, with a tracking link on each.', 'A record of every account we run, kept in Alex’s current setup for now, with a stronger system as we grow.', 'Daily reports start; the first Monday scoreboard follows.', 'The recruiting site and ad mockups come to you for review.'].map((s) => <li key={s}>{s}</li>)}
        </ol>
        <h3>What success looks like after 30 days</h3>
        <ul className="pl-checks">
          {['Every talent in the dashboard with a service level and a written plan.', 'Every new signing contacted within 24 hours, with a plan within 72.', 'Starting numbers recorded and at least one check-in logged for every talent.', 'The first Priority and Top talent live on new platforms, with tracking links.', 'A daily report from everyone, every weekday, and four Monday scoreboards.', 'A plan for secure account access as we grow, if approved.'].map((s) => <li key={s}>{s}</li>)}
        </ul>
        <h3>Inbound recruiting</h3>
        <p>We haven&rsquo;t put enough into bringing talent to us. I&rsquo;ll build a talent-facing site with an application form that lands directly in the dashboard&rsquo;s Recruiting page, plus ads that send creators to it once we&rsquo;ve confirmed which platforms allow them. Mockups follow for your review.</p>
        <Gate n="3" q="Can we start executing?" />
      </Sec>

      <Sec id="growth" n="07" kicker="More than Meta ads" title="Growth and paid promotion" lead="Ads are one tool in a bigger kit. We grow three different things, and each one needs a different mix.">
        <div className="pl-grid3">
          <div className="pl-card"><span className="pl-tag">Talent</span><b>More fans to each page</b><p>Promo pages and paid shoutouts, creator collabs, cross-promotion between our own talent, community promotion on platforms like Reddit, and brand deals and partnerships, which Kayleigh already runs.</p></div>
          <div className="pl-card"><span className="pl-tag">Luxe</span><b>More creators to us</b><p>The recruiting site and ads, creator referrals, partnerships with people creators already trust, and a Luxe presence that makes us the agency they want to sign with.</p></div>
          <div className="pl-card"><span className="pl-tag">iCheck</span><b>More users and placements</b><p>More of our talent placed on iCheck, promotion through their audiences, and paid campaigns where the platforms allow them.</p></div>
        </div>
        <h3>From the basics to creative campaigns</h3>
        <div className="pl-grid2">
          <div className="pl-card"><b>The basics</b><p>Free growth every talent should have: profiles, links, posting rhythm and cross-promotion.</p></div>
          <div className="pl-card"><b>Partnerships and collabs</b><p>Brand deals, creator collabs and partner pages that put talent in front of new audiences.</p></div>
          <div className="pl-card"><b>Paid promotion</b><p>Promo pages, shoutouts and ads, each tested small before we put real money behind it.</p></div>
          <div className="pl-card"><b>Creative campaigns</b><p>Bigger ideas built around a talent or a moment, for when the basics are in place.</p></div>
        </div>
        <p>I keep a working playbook of growth ideas across all four levels. I&rsquo;ll bring forward the ones that fit each talent and each goal as proposals, and the approved ones go into the dashboard as tasks. Approved strategies are kept in the dashboard&rsquo;s Playbooks section, grouped by type. Ideas that aren&rsquo;t approved stay with me until they are.</p>
        <div className="pl-card pl-accent"><b>Budgets: nothing is spent without approval.</b><p>For each of the three, I&rsquo;ll propose a small test budget and the number it should move. We run it, report the results on the Monday scoreboard, and scale only what works.</p></div>
        <div className="pl-decision"><p className="pl-flag-t"><span aria-hidden>🔷</span>Decision for leadership: a test budget for each</p><p>How much we test with each month for talent, Luxe and iCheck, and whether iCheck promotion comes from the marketing budget or iCheck&rsquo;s own.</p></div>
      </Sec>

      <Sec id="flags" n="08" kicker="Needs leadership's attention" title="Flags for leadership" lead="The first three matter most.">
        <div className="pl-flags">
          <Flag t="1 · Operational security">Alex&rsquo;s current setup works for now, and we build on top of it. As we scale, logins should stay with Luxe when people leave, so in time we&rsquo;ll want a Luxe-owned password manager, company emails and phone numbers for the accounts we run, a record of who can get into what, same-day offboarding, and passwords out of Discord and texts. If some of this exists already, I just need to know what&rsquo;s in place.</Flag>
          <Flag t="2 · Posting on every platform is the next level">Today we advise on talent&rsquo;s Instagram, TikTok and X but don&rsquo;t post on them; Alex&rsquo;s team posts only on platforms like Reddit, Snapchat and Tryst. The agencies we compete with post everywhere. We start with the current setup and grow operations until we can post on Instagram, TikTok and X for Top talent.</Flag>
          <Flag t="3 · Who owns the accounts we create">If a talent leaves, does Luxe keep the accounts we built and ran, or do they go with her? We also need written permission from each talent before we post on her behalf. This may belong in the talent contract.</Flag>
          <Flag t="4 · Tracking links and attribution">I recommend tracking links on every new account Alex sets up, leaving the accounts he already runs as they are, and not asking talent to change their main link right now. Some of our impact will show up as growth rather than attributed revenue. Talent have already asked whether this work is being done for them, so visible results matter. Update (Dec 21): leadership approved the X launch, so Top talent now put their own tracked link in their Twitter bio and a pinned post, with Kayleigh&rsquo;s guidance.</Flag>
          <Flag t="5 · Alex's capacity">At roughly half his time, there&rsquo;s a limit to how many Top talent Alex can post for. I&rsquo;ll propose a cap after the first two weeks.</Flag>
          <Flag t="6 · Putting more talent on iCheck">Placing more of our talent on iCheck gives them exposure and brings more users to iCheck. If we aren&rsquo;t doing it for every suitable talent, we should be.</Flag>
          <Flag t="7 · Ad platform rules for recruiting">Ad platforms are strict about anything tied to adult content. I&rsquo;ll confirm which allow agency recruiting ads before we design any.</Flag>
          <Flag t="8 · Alex as &ldquo;funnels and tech&rdquo;">On Discord and elsewhere, Alex is known as the &ldquo;funnels and tech&rdquo; person: funnels, links, and support across social platforms. I think that fits the Operations lane in this plan, since whoever runs an account owns its links and its place in the funnel, and platform support is part of setup. I want to make sure we all mean the same thing by his role. If &ldquo;funnels and tech&rdquo; covers more than this plan assumes, tell me and I&rsquo;ll build it in.</Flag>
          <Flag t="9 · The promo group">I noticed a promo group on Discord with other people working in it, and I&rsquo;d like to understand how it fits. Is it another team promoting our talent, or something different that goes by the same name? If it overlaps with marketing, I&rsquo;d like to know why it&rsquo;s set up separately, whether it will use the same content, accounts and links we do, and whether it should come into this structure. The aim is one clear picture of who promotes our talent, so no one doubles up or gets in each other&rsquo;s way.</Flag>
          <Flag t="10 · Meta ads, done the smart way">Chase asked about Meta ads specifically, and they&rsquo;re on the table, for talent too. Meta is strict about anything tied to adult content: ads can&rsquo;t link to or show adult subscription sites, and rejected ads can put the ad account at risk. So we use it carefully: clean creative, ads that grow a talent&rsquo;s mainstream presence rather than pointing at her paid page, and small tests before any real spend. Meta is one channel among several; promo, collabs, partnerships and brand deals carry a lot of the growth too.</Flag>
        </div>
      </Sec>

      <Sec id="needs" n="09" kicker="The ask" title="What it costs, and what I need">
        <div className="pl-card pl-accent"><b>Nothing new to start.</b><p>The plan runs on the team and the dashboard we already have. Add-ons such as a password manager, phone numbers, the recruiting site and ads are each quoted when we decide to add them, and nothing is bought without your approval.</p></div>
        <div className="pl-table">
          <div className="pl-tr pl-th"><span>Decision</span><span>Why it matters</span></div>
          {[
            ['The active talent list', 'Nothing loads without it'],
            ['Who sits at each service level', 'Decides who gets Alex’s operations work'],
            ['Confirm Alex’s 50/50 split with iCheck and his “funnels and tech” scope', 'Sets how much operations work we can take on'],
            ['What the promo group does and how it fits', 'Keeps two teams from promoting the same talent'],
            ['A test budget for talent, Luxe and iCheck', 'Nothing is spent until it’s approved'],
            ['Password manager, company emails and numbers', 'Needed before Alex runs accounts at scale'],
            ['Account ownership and talent permission to post', 'Protects Luxe if a talent leaves'],
            ['Tracking links beyond Top talent’s own Twitter, Reddit and Bluesky', 'Decides what else we can attribute'],
            ['The metrics list Charity mentioned', 'Folded into the Monday scoreboard'],
          ].map(([a, b]) => <div key={a} className="pl-tr"><span>{a}</span><span>{b}</span></div>)}
        </div>
      </Sec>

      <section id="signoff" className="pl-sec pl-signsec">
        <div className="pl-sec-head"><p className="pl-eyebrow"><span className="pl-num">10</span>Your call</p><h2>Sign-off</h2><p className="pl-lead">Three decisions. Once all three are approved, you&rsquo;ll create your dashboard account and the first tasks will be waiting in Approvals.</p></div>
        <SignOff />
      </section>

      <footer className="pl-foot">Prepared by Danny, Interim CMO · Luxe Marketing · Confidential</footer>
    </main>
  )
}
