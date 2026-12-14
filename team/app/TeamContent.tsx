import CheckIn from './CheckIn'

const Sec = ({ id, n, kicker, title, lead, children }: { id: string; n: string; kicker: string; title: string; lead?: string; children: React.ReactNode }) => (
  <section id={id} className="pl-sec">
    <div className="pl-sec-head"><p className="pl-eyebrow"><span className="pl-num">{n}</span>{kicker}</p><h2>{title}</h2>{lead && <p className="pl-lead">{lead}</p>}</div>
    {children}
  </section>
)
const Flag = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <div className="pl-flag"><p className="pl-flag-t"><span aria-hidden>⚠️</span>{t}</p><div>{children}</div></div>
)
const List = ({ items }: { items: string[] }) => <ul className="pl-ul">{items.map((i) => <li key={i}>{i}</li>)}</ul>

const STEPS: [string, string, string][] = [
  ['Signing day', 'Jaelyn', 'Sends the onboarding questionnaire and logs the signing with the time it happened.'],
  ['Within 24 hours', 'Jaelyn to Kayleigh', 'The answers go to Kayleigh, and Kayleigh makes first contact.'],
  ['Within 72 hours', 'Kayleigh, reviewed by Danny', 'A written plan: cleanup, niche, content direction, first priorities. Starting numbers recorded.'],
  ['Service level set', 'Danny, approved by leadership', 'Priority and Top talent go to Alex.'],
  ['Operations', 'Alex', 'Sets up accounts on new platforms and, for Top talent, posts on the accounts we run.'],
  ['Ongoing check-ins', 'Kayleigh', 'Each logged with the next date, what the talent put in place, and what changed.'],
  ['30-day review', 'Danny', 'Results against starting numbers, the plan adjusted, the service level reviewed.'],
]

const FLOW: [string, string, string][] = [
  ['Proposed', 'Anyone', 'A task is proposed with an owner, a due date and “Done when”: what counts as finished.'],
  ['Approved', 'An admin', 'Approved, or sent back with a note.'],
  ['In progress', 'The owner', 'Doing, or Blocked with a reason. Blocked work shows on the Overview.'],
  ['Ready for review', 'The owner', 'Finished work comes back with notes for the admin.'],
  ['Done', 'An admin', 'Checked against “Done when” and signed off, with who and when on record.'],
]

const SHOTS: [string, string, string][] = [
  ['approvals', 'Approvals', 'Proposed work waits for an admin, and finished work comes back to be checked.'],
  ['taskform', 'A task', 'Each task says who owns it, when it’s due and what “done” means.'],
  ['review', 'Ready for review', 'Finished work is checked before it’s marked done. Only admins can close a task.'],
  ['overview', 'Overview', 'What’s overdue or blocked, talent at risk and today’s reports, at a glance.'],
  ['talent', 'Talent', 'Stage, last contact and next check-in for every talent. Overdue check-ins turn red.'],
  ['record', 'A talent’s record', 'Starting numbers, latest numbers and notes to Sales live on each talent.'],
  ['content', 'Content', 'Requested, received, ready, posted: the handoff from Kayleigh to Alex.'],
  ['brands', 'Brand deals', 'Each pitch from research to signed, with leadership review built in.'],
  ['reports', 'Daily reports', 'Five lines from everyone by 5 PM PT.'],
  ['playbooks', 'Playbooks', 'Our approved strategies, grouped by type. Only approved ones are added, and their work goes into Tasks.'],
  ['guides', 'Guides', 'Every guide, step by step, right where you work.'],
]

export default function TeamContent() {
  return (
    <main className="pl">
      <nav className="pl-nav" aria-label="Sections">
        <span className="pl-brand">LUXE <i>Marketing</i></span>
        <div>
          <a href="#plan">Plan</a><a href="#structure">Structure</a><a href="#lanes">Your lane</a><a href="#dashboard">Dashboard</a><a href="#measure">Measure</a><a href="#meta">Meta</a><a href="#checkin" className="pl-nav-cta">Check in</a>
        </div>
      </nav>

      <header className="pl-hero">
        <p className="pl-eyebrow">LUXE Marketing · Team game plan</p>
        <h1>How we work <em>now</em></h1>
        <p className="pl-lead">Everything from Monday’s kickoff, in one place. Study it by <b>Wednesday</b>, send your check-in at the bottom, and on <b>Friday</b> we’ll meet briefly to hear what’s working and what isn’t.</p>
        <div className="pl-hero-cta"><a className="pl-btn" href="#plan">Start reading</a><a className="pl-btn ghost" href="#dashboard">Watch the walkthrough</a></div>
        <div className="pl-three">
          <div><span className="pl-num">01</span><b>The game plan</b><p>The structure, who owns what, and how every talent moves through the department.</p></div>
          <div><span className="pl-num">02</span><b>The dashboard</b><p>Where all of our work lives now: talent, tasks, approvals, guides and daily reports.</p></div>
          <div><span className="pl-num">03</span><b>The Meta campaign</b><p>Chase’s priority: how we’ll run it, who does what, and what we need to launch.</p></div>
        </div>
      </header>

      <Sec id="plan" n="01" kicker="The game plan" title="Why we’re changing" lead="LUXE has the people to run a real marketing department. What we’ve been missing is one shared system, so good work is easy to see, easy to follow through on, and easy to measure.">
        <div className="pl-grid2">
          {[
            ['The first days set the tone.', 'Reaching out quickly and showing progress from day one tells talent we’re already working on their growth, so they feel supported from the start.'],
            ['Good advice needs follow-through.', 'Recommendations get made, but there hasn’t been a set route to acting on them, or a check on whether they worked.'],
            ['We need to show results, not just activity.', 'Starting numbers, check-ins and tracking links let us prove what our work does for each talent.'],
            ['Retention is where we win or lose talent.', 'Most talent we lose leave after experiencing our services. Keeping them heard, answered quickly and seeing results protects revenue as much as new traffic does.'],
            ['Logins need to stay safe.', 'Passwords and verification codes moving through texts and Discord is slow and risky. They stay out of chats from here on.'],
          ].map(([h, p]) => <div key={h} className="pl-card"><b>{h}</b><p>{p}</p></div>)}
          <div className="pl-card pl-accent"><b>What this means for you</b><p>One place for your work, a clear lane, and credit for what you do, because it’s all recorded.</p></div>
        </div>
      </Sec>

      <Sec id="structure" n="02" kicker="How we’re organized" title="The structure" lead="Danny leads the department and sets its strategy. Three arms report to him, each with one job.">
        <div className="pl-org">
          <div className="pl-org-lead"><b>Danny · Strategy and leadership</b><span>Sets priorities, reviews every plan before it goes out, and reports to leadership</span></div>
          <div className="pl-org-arms">
            <div><b>Onboarding</b><i>Jaelyn</i><span>Logs every signing and hands talent to Kayleigh within 24 hours</span></div>
            <div><b>Social media consultant</b><i>Kayleigh</i><span>The talent relationship: cleanup, niche, content direction and brand deals</span></div>
            <div><b>Operations</b><i>Alex</i><span>Runs the accounts we run: setup, posting, streaming and iCheck placement</span></div>
          </div>
          <div className="pl-org-base">Every step is logged in the dashboard</div>
        </div>

        <blockquote className="pl-quote"><b>Kayleigh advises on accounts the talent runs. Alex runs the accounts we run.</b><span>Who owns a task depends on who’s hands-on, not on the platform. Whoever runs an account also owns its links and its place in the funnel.</span></blockquote>

        <h3>Service levels</h3>
        <p>Every talent gets onboarding and Kayleigh’s consulting. Alex’s operations work goes to the talent who matter most, until we have the capacity to offer it more widely. Leadership decides who sits at each level.</p>
        <div className="pl-grid3">
          <div className="pl-card"><span className="pl-tag">Standard</span><b>Every talent</b><p>Onboarding, account cleanup and positioning, niche and content direction, regular check-ins with before-and-after tracking.</p></div>
          <div className="pl-card"><span className="pl-tag">Priority</span><b>Higher earners, talent we most want to keep, and high-potential talent</b><p>Standard, plus Alex sets them up on new and underused platforms, which they post on themselves.</p></div>
          <div className="pl-card pl-accent"><span className="pl-tag">Top</span><b>Our highest earners</b><p>Priority, plus Alex’s team posts for them on the platforms we run.</p></div>
        </div>
      </Sec>

      <Sec id="journey" n="03" kicker="How it runs" title="How a talent moves through the department" lead="Same steps, same order, every time, and every step is logged in the dashboard. If it isn’t in the dashboard, it isn’t in the system.">
        <ol className="pl-steps">
          {STEPS.map(([h, who, p]) => <li key={h}><b>{h}</b><i>{who}</i><p>{p}</p></li>)}
        </ol>
        <div className="pl-grid2">
          <div className="pl-card"><b>Content handoff</b><p>Kayleigh gets content from the talent and logs it; Alex posts from what’s marked Ready. Requests run through the dashboard, not group chats.</p></div>
          <div className="pl-card"><b>Keeping talent</b><p>Talent messages get answered the same business day. A talent who goes quiet, misses two check-ins or raises a complaint is marked At risk, and Danny contacts them within one business day.</p></div>
          <div className="pl-card"><b>Escalation</b><p>No action after two check-ins comes to Danny. Still stuck after he’s spoken with them, it goes to Charity.</p></div>
          <div className="pl-card"><b>Working with Sales</b><p>We bring more fans to each talent’s page and keep talent with LUXE; Sales turns those fans into revenue. Positioning changes go to Sales, and warning signs travel both ways.</p></div>
        </div>
        <div className="pl-card pl-accent pl-gap"><b>One version of the truth</b><p>The game plan, the dashboard and its guides, and any meeting notes, scripts or slides always match. When something changes in one of them, it’s updated in all of them the same day. If you change something, or spot something that’s out of date, tell Danny.</p></div>
      </Sec>

      <Sec id="lanes" n="04" kicker="Your lane" title="What each of you owns" lead="Read both lanes, not just your own. Most of the work hands off from one to the other.">
        <div className="pl-grid2 pl-lanes">
          <div className="pl-card pl-lane">
            <span className="pl-tag">Social media consultant</span>
            <b className="pl-lane-name">Kayleigh</b>
            <p className="pl-lane-sum">You own the talent relationship.</p>
            <h4>What you own</h4>
            <List items={[
              'First contact within 24 hours of Jaelyn’s handoff.',
              'A written plan within 72 hours, reviewed by Danny before it goes out.',
              'Starting numbers recorded before any changes.',
              'Check-ins logged with what changed and the next date.',
              'Content requests from talent, and the handoff to Alex.',
              'Brand partnership research and pitches. Leadership reviews pitches before they’re sent.',
            ]} />
            <h4>Your dashboard pages</h4>
            <p>Talent, Content, Brand deals, Tasks and Daily reports.</p>
            <h4>Your guides in the dashboard</h4>
            <p>1 Dashboard quickstart · 3 Cleanup, starting numbers and check-ins · 6 Content handoff · 7 Daily report · 9 How a task moves · 10 Tips and quirks</p>
            <h4>How your work is measured</h4>
            <p>Talent with a current plan, check-ins on time, recommendations adopted, 30-day growth against starting numbers, reply time, and brand deals pitched and closed.</p>
            <h4>In the Meta campaign</h4>
            <p>The talent side: coordinating with the chosen talent, sourcing content, and recording her starting numbers.</p>
          </div>
          <div className="pl-card pl-lane">
            <span className="pl-tag">Operations</span>
            <b className="pl-lane-name">Alex</b>
            <p className="pl-lane-sum">You run the accounts we run.</p>
            <h4>What you own</h4>
            <List items={[
              'Setting up accounts on new platforms for Priority and Top talent.',
              'Posting for Top talent, from content marked Ready.',
              'A tracking link on every account we run.',
              'Stream schedules and iCheck placements.',
              'A weekly health check on every account, with bans, locks or flags reported the same day.',
            ]} />
            <p className="pl-mut pl-small">Your iCheck work stays as it is. This lane covers your marketing time.</p>
            <h4>Your dashboard pages</h4>
            <p>Access, Content, Streams, Tasks and Daily reports.</p>
            <h4>Your guides in the dashboard</h4>
            <p>1 Dashboard quickstart · 4 Account setup · 5 Tracking links · 6 Content handoff · 8 Access and security · 9 How a task moves · 10 Tips and quirks</p>
            <h4>How your work is measured</h4>
            <p>Accounts set up, posts per week, traffic and subscribers through tracking links, stream hours against plan, iCheck placements, and account health.</p>
            <h4>In the Meta campaign</h4>
            <p>Operations: setting up the ad account and campaigns to spec, tracking links, daily monitoring and the numbers.</p>
          </div>
        </div>
        <div className="pl-card pl-accent pl-gap"><b>Security, for everyone</b><p>Passwords never go in Discord, texts, email or the dashboard. Every account we run is listed on the Access page: platform, handle, who can get in and where the login lives, never the password itself. Anything unusual, like a lockout, a strange login or a ban, gets reported the same day (Guide 8).</p></div>
      </Sec>

      <Sec id="dashboard" n="05" kicker="Where the work lives" title="The dashboard" lead="One place for every talent, task, approval and report. Start with the walkthrough, then click around: everything you add can be edited later.">
        <video className="pl-video" controls preload="metadata" poster="/media/poster.jpg" playsInline><source src="/media/walkthrough.mp4" type="video/mp4" /></video>
        <h3>How a task moves</h3>
        <p>Leadership approves what gets done, and signs off that it got done. Every task follows the same five steps.</p>
        <ol className="pl-flow">
          {FLOW.map(([t, who, c]) => <li key={t}><b>{t}</b><span className="pl-tag">{who}</span><p>{c}</p></li>)}
        </ol>
        <div className="pl-grid2 pl-gap">
          <div className="pl-card"><b>Your part</b><p>Propose tasks with a clear “Done when,” keep your own work moving, and set it to Ready for review when it’s finished. Use the “Mine” filter in Tasks to see just yours.</p></div>
          <div className="pl-card"><b>Your daily report</b><p>Five short lines in Daily reports by 5 PM PT every weekday: Done, In progress, Blocked (and what you need), Numbers, and Tomorrow. Danny reviews every one (Guide 7).</p></div>
        </div>
        <div className="pl-card pl-accent pl-gap"><b>Guides and Playbooks</b><p>Guides are how we do things, step by step. Playbooks are our approved strategies, grouped by type, like paid promo. A strategy only goes into Playbooks once it’s approved, and its work shows up in Tasks.</p></div>
        <h3>A quick tour</h3>
        <div className="pl-shots">
          {SHOTS.map(([f, t, c]) => (
            <figure key={f} className="pl-shot"><img src={`/media/${f}.jpg`} alt={`${t} screen`} loading="lazy" /><figcaption><b>{t}</b><span>{c}</span></figcaption></figure>
          ))}
        </div>
        <p className="pl-mut pl-small">Screenshots use sample talent. Your invite comes from Danny: sign in with the email it went to. For security, the dashboard signs you out after 4 hours without activity, and this page asks for the passcode again after 6 hours. Not sure where something goes? Ask Danny before logging it somewhere else.</p>
      </Sec>

      <Sec id="measure" n="06" kicker="Results, not activity" title="How we measure it" lead="Leadership sees five numbers every Friday, plus growth against starting numbers for every talent we work with.">
        <div className="pl-kpis">
          {[['Talent with a current plan', 'Updated in the last 14 days'], ['Hours to first contact', 'Signing to first message'], ['Talent lost', 'This week, with the reason'], ['New attributed subs', 'Through our tracking links'], ['Attributed revenue', 'Confirmed with Sales']].map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
        </div>
        <div className="pl-card pl-gap"><b>Why starting numbers matter</b><p>Most of Kayleigh’s work happens on accounts where we won’t ask talent to change their main link, so it can’t carry a tracking link. That doesn’t mean it isn’t working. We measure it with before-and-after: starting numbers at onboarding, compared at every check-in and at 30 days. The starting number is the “before” in every result we report.</p></div>
      </Sec>

      <Sec id="meta" n="07" kicker="Chase’s priority" title="The Meta campaign" lead="Chase wants Meta ads running. We’ll run them the smart way: ads that grow a talent’s mainstream audience, tested small, measured properly, and run through the same structure as everything else.">
        <p>The Meta ads test is our first playbook. You’ll find it in the dashboard under Playbooks, in the Paid promo group.</p>
        <div className="pl-status">
          <span className="pl-chip wait">Talent: confirmed Monday</span>
          <span className="pl-chip wait">Test budget: confirmed Monday</span>
          <span className="pl-chip ok">Everything else: ready</span>
          <span className="pl-chip ok">Target: live Wednesday</span>
        </div>

        <h3>The approach</h3>
        <div className="pl-grid3">
          <div className="pl-card"><b>Grow her Instagram, not her paid page</b><p>Ads send people to the talent’s Instagram profile. In Meta’s terms that’s a Traffic campaign with her Instagram profile as the destination, optimized for profile visits. Her profile does the rest.</p></div>
          <div className="pl-card"><b>Start small</b><p>One talent, a capped test budget and a fixed run. We learn what works before anyone puts real money behind it.</p></div>
          <div className="pl-card"><b>Measure everything</b><p>Starting numbers before launch, the numbers every day while it runs, and the results on Friday’s scoreboard.</p></div>
        </div>

        <h3>The timeline</h3>
        <div className="pl-grid3">
          <div className="pl-card"><span className="pl-tag">Monday</span><b>Decisions</b><p>Charity and Chase confirm the talent and the test budget. Kayleigh reaches out to the talent for her written OK the same day.</p></div>
          <div className="pl-card"><span className="pl-tag">Tuesday</span><b>Setup</b><p>Alex sets up the ad account with Danny. Kayleigh records her starting numbers and gathers content she’s approved. Danny approves the ads, and they’re submitted to Meta by the end of the day.</p></div>
          <div className="pl-card pl-accent"><span className="pl-tag">Wednesday</span><b>Live</b><p>The ads run as soon as Meta approves them. Alex’s first numbers go in that day’s report, and results land on Friday’s scoreboard.</p></div>
        </div>
        <p className="pl-mut pl-small pl-gap">If anything holds us up, like Meta’s review or an account check, Danny hears about it the same day.</p>

        <Flag t="Why our ads never point at OnlyFans">Meta’s ad rules ban adult content in ads, including nudity, near-nudity, sexually suggestive poses and revealing clothing. OnlyFans’ own Terms of Service also tell creators not to promote their account using Google Ads “or any similar advertising platform.” An ad that points at a talent’s OnlyFans puts our ad account and her OnlyFans account at risk, so every ad stays clean and sends people to her Instagram.</Flag>

        <h3>Who does what</h3>
        <div className="pl-table">
          <div className="pl-tr pl-th"><span>Who</span><span>Their part</span></div>
          <div className="pl-tr"><span>Danny</span><span>Owns the campaign: strategy, setup instructions, creative and spend approval, and reporting results to leadership.</span></div>
          <div className="pl-tr"><span>Kayleigh</span><span>The talent side: coordinating with the chosen talent, sourcing content she’s approved, and recording her starting numbers.</span></div>
          <div className="pl-tr"><span>Alex</span><span>Operations: setting up the ad account and campaigns to Danny’s spec, tracking links, daily monitoring and the numbers.</span></div>
          <div className="pl-tr"><span>Charity and Chase</span><span>Approve the talent and the test budget before anything goes live.</span></div>
        </div>

        <h3>Creative rules</h3>
        <div className="pl-grid2 pl-dd">
          <div className="pl-card do"><b>Do</b><List items={[
            'Clean, everyday content from her niche, like fitness, a day in the life or travel.',
            'Short vertical video, with two or three variations to compare.',
            'Captions that sound like her.',
            'Only content she has approved for ads.',
          ]} /></div>
          <div className="pl-card dont"><b>Don’t</b><List items={[
            'Nudity, near-nudity, suggestive poses or revealing clothing.',
            'Sexual language or innuendo.',
            'Any mention, username, logo or link of OnlyFans or any subscription site.',
            'Anything she hasn’t approved.',
          ]} /></div>
        </div>
        <p className="pl-mut pl-small">Danny approves every ad before it’s submitted. When in doubt, leave it out: a rejected ad counts against the account.</p>

        <h3>Setup checklist</h3>
        <p>Alex sets this up with Danny on Tuesday, once the talent and budget are confirmed.</p>
        <ol className="pl-steps">
          {[
            ['A LUXE-owned Business Portfolio', 'Created in Meta Business for LUXE, not on anyone’s personal account. Danny and Alex are admins, with two-factor sign-in on for both.'],
            ['The ad account', 'Created inside the portfolio. Leadership adds the payment method directly in Meta: card details never go through chat or the dashboard.'],
            ['A spending limit', 'Set the account spending limit to the approved test budget, so it can’t spend a dollar more.'],
            ['Her Instagram, connected', 'Only with her written OK on file. She approves the request in her own Instagram app. We never ask for her password.'],
            ['A clean bill of health', 'Check Account Quality shows no issues before building anything.'],
            ['Logged in Access', 'The portfolio, the ad account and the connected Instagram, with who has access. Never passwords.'],
          ].map(([h, p]) => <li key={h}><b>{h}</b><p>{p}</p></li>)}
        </ol>

        <h3>The campaign, to spec</h3>
        <div className="pl-table">
          <div className="pl-tr pl-th"><span>Setting</span><span>What we use</span></div>
          <div className="pl-tr"><span>Objective</span><span>Traffic</span></div>
          <div className="pl-tr"><span>Destination</span><span>Her Instagram profile</span></div>
          <div className="pl-tr"><span>Optimized for</span><span>Instagram profile visits</span></div>
          <div className="pl-tr"><span>Audience</span><span>18 and older. Locations to be confirmed with Danny.</span></div>
          <div className="pl-tr"><span>Placements</span><span>Instagram</span></div>
          <div className="pl-tr"><span>Creative</span><span>Two or three approved variations</span></div>
          <div className="pl-tr"><span>Budget and length</span><span>Confirmed by leadership on Monday</span></div>
          <div className="pl-tr"><span>Naming</span><span>luxe-meta-talent-yyyymm-variation, e.g. luxe-meta-ana-202612-a</span></div>
        </div>
        <p className="pl-mut pl-small">Nothing goes live until Danny has reviewed the full campaign.</p>

        <h3>Before launch, while it runs, and after</h3>
        <div className="pl-grid3">
          <div className="pl-card"><span className="pl-tag">Before · Kayleigh</span><p>By Tuesday, record her starting numbers: followers, average likes and comments, profile visits if shown, posts per week. Leadership adds her subscriber count. Check her bio and links are clean, since a Beacons link just cost James his Instagram. Make sure she knows when the ads start.</p></div>
          <div className="pl-card"><span className="pl-tag">Daily · Alex</span><p>Every morning, check Ads Manager and Account Quality. Put spend, profile visits, cost per visit and new followers in the Numbers line of your daily report.</p></div>
          <div className="pl-card"><span className="pl-tag">Friday · Danny</span><p>The scoreboard: spend, profile visits, new followers and cost per follower, and the change in her followers and subscribers against her starting numbers.</p></div>
        </div>

        <Flag t="Stop rules">Pause everything and tell Danny the same day if an ad is rejected or the account gets a warning, if her Instagram gets any warning or restriction, or if spend reaches the cap. Never resubmit a rejected ad, or open a new ad account to get around a restriction, without Danny. New ad accounts are watched closely, and repeated rejections can get the whole account restricted.</Flag>

        <div className="pl-decision"><p className="pl-flag-t"><span aria-hidden>🔷</span>What we need confirmed on Monday</p><p>Which talent we test with, the test budget and length, the payment method on LUXE’s ad account, the talent’s written OK, whether we add a dedicated tracking link to her setup, and which locations we target. With those in, we set up Tuesday and go live Wednesday.</p></div>

        <p className="pl-mut pl-small pl-gap">Meta’s rules: <a href="https://transparency.meta.com/policies/ad-standards/objectionable-content/adult-content" target="_blank" rel="noreferrer">Adult content</a> · <a href="https://transparency.meta.com/policies/ad-standards/objectionable-content/adult-nudity-and-sexual-activity/" target="_blank" rel="noreferrer">Adult nudity and sexual activity</a> · <a href="https://transparency.meta.com/policies/ad-standards/objectionable-content/adult-sexual-solicitation-and-sexually-explicit-language/" target="_blank" rel="noreferrer">Adult sexual solicitation</a></p>
      </Sec>

      <section id="checkin" className="pl-sec pl-signsec">
        <div className="pl-sec-head"><p className="pl-eyebrow"><span className="pl-num">08</span>By Wednesday</p><h2>Your check-in</h2><p className="pl-lead">Tick what you’ve studied and send any questions or concerns. Danny will see them before Friday’s check-in. You can send it more than once as you go.</p></div>
        <CheckIn />
      </section>

      <footer className="pl-foot">LUXE Marketing · Team game plan · Questions anytime: ask Danny.</footer>
    </main>
  )
}
