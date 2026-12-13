import { ArrowDownToLine, ArrowUpRight, ChevronDown, Folder, Mail } from 'lucide-react'
import { GlobalContactMap } from '@/components/global-contact-map'

const GITHUB_URL = 'https://github.com/nibruad16'
const LINKEDIN_URL = 'https://www.linkedin.com/in/nibru-kefyalew/'
const LEETCODE_URL = 'https://leetcode.com/u/nibruad21/'
const CODEFORCES_URL = 'https://codeforces.com/profile/nibruad21'
const EMAIL = 'nibruad16@gmail.com'
const RESUME_PATH = '/resume.pdf'

const failedCode = `def find_pair(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        seen[value] = i
        if target - value in seen:
            return [seen[target - value], i]
    return None`

const goldCode = `def find_pair(
    nums: list[int], target: int
) -> list[int] | None:
    """Return two distinct indices summing to target."""
    seen: dict[int, int] = {}
    for i, value in enumerate(nums):
        complement = target - value
        # check first: i must not pair with itself
        if complement in seen:
            return [seen[complement], i]
        seen[value] = i
    return None`

const facts = [
  ['27', 'AI projects delivered', 'Freelance on Upwork'],
  ['100%', 'Job Success', 'Upwork rating'],
  ['500+', 'Problems solved', 'LeetCode / Codeforces · A2SV'],
]

const nowBuilding: { status: string; title: string; body: string; tags: string[]; url?: string }[] = [
  { status: 'Recent build · open source', url: 'https://github.com/nibruad16/upwork-market-scanner', title: 'Upwork market scanner & proposal drafter', body: 'An automation system that connects to Upwork\'s official MCP server, scans the market every week, analyzes rates, keywords, and competitors, and drafts proposals for matching jobs. Read-only by design: I review and send everything. The first run analyzed 78 jobs and 85 competitor profiles.', tags: ['n8n', 'Node.js', 'Claude API', 'MCP', 'Docker'] },
  { status: 'Built · open source', url: 'https://github.com/nibruad16/distributed-lead-extraction-engine', title: 'LeadHunter: B2B lead extraction engine', body: 'Type "tour operators in Addis Ababa" and it collects matching businesses, audits each website for booking, payments, CRM, and chat signals, scores their digital maturity, and recommends which system to pitch. Leads stream to a dashboard in real time and export to CSV.', tags: ['Next.js', 'NestJS', 'Redis queues', 'Python + Playwright', 'PostgreSQL'] },
]

const projects: { title: string; body: string; tags: string[]; url?: string }[] = [
  { title: 'Edbora: salon booking & beauty academy', body: 'MVP for a beauty salon and its academy: public site with booking and academy registration, plus a staff area for reception, intakes, and catalog. Fastify API with Zod and OpenAPI docs on Supabase Postgres.', tags: ['Next.js 15', 'Fastify', 'TypeScript', 'Supabase', 'Turborepo'], url: 'https://github.com/nibruad16/Edbora' },
  { title: 'SwipeLearn', body: 'AI app that turns blog posts into swipeable knowledge cards: a Flutter mobile app on a FastAPI backend that uses OpenAI to build the cards.', tags: ['Flutter', 'FastAPI', 'OpenAI', 'Docker'], url: 'https://github.com/nibruad16/SWIPELEARN' },
  { title: 'RoastFlow API', body: 'E-commerce backend for a coffee roastery: catalog, cart, checkout, inventory, coupons, and payment gateway integrations.', tags: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'Postgres'] },
  { title: 'Solar radiation data analysis', body: 'Cleaning and analysis pipeline for meteorological data from Benin, Sierra Leone, and Togo: EDA, outlier handling, correlations, and visual reports.', tags: ['Python', 'Pandas', 'NumPy', 'SciPy'], url: 'https://github.com/nibruad16/MoonLight-Energy-Solutions' },
  { title: 'Digital health care management system', body: 'Front end for a health care management system at EagleLion Systems, plus the project documentation.', tags: ['Next.js', 'React', 'Documentation'] },
  { title: 'Competitive programming', body: '500+ solved problems on LeetCode and Codeforces across graphs, dynamic programming, and trees, optimized for time and space.', tags: ['Python', 'C++', 'Algorithms'], url: 'https://github.com/nibruad16/Problem-solving' },
]

const experience: { period: string; company: string; role: string; body: string }[] = [
  { period: 'Oct 2026 → now', company: 'BAYN Software Solutions and Digital Studio', role: 'Co-founder & Lead Developer', body: 'Co-founded BAYN and lead development of its software products. Its main product is Timhirt Bet, a multi-tenant school management platform with Claude-powered AI features. I also present the products to schools and organizations.' },
  { period: 'Jul 2025 → now', company: 'Upwork', role: 'Full-Stack AI Developer', body: '27 AI projects delivered with 100% Job Success: full-stack apps, AI features, n8n automation, and AI content pipelines for startups and growing businesses.' },
  { period: '2025 → 2026', company: 'AfterQuery & Revelo', role: 'AI Code Evaluator', body: 'Debugging and evaluating AI-generated Python, JavaScript, and C++ for model training, and writing gold-standard solutions and rationales.' },
  { period: 'Nov 2024 → Jan 2025', company: 'Intertechub', role: 'Backend Developer', body: 'Designed and built APIs with Node.js, Express, and MongoDB, and optimized database performance.' },
  { period: 'Jul → Sep 2024', company: 'EagleLion Systems', role: 'Front-end Developer', body: 'Built a digital health care management system in Next.js and wrote its technical documentation.' },
  { period: 'Apr 2024 → 2025', company: 'Africa to Silicon Valley', role: 'A2SV Fellow', body: '500+ algorithm problems solved and peer mentoring in DP, graphs, and trees. 7th place in the EtCPC City Cup (May 2024), and coordinator and mentor for EtCPC 2024.' },
  { period: '2021 → 2026', company: 'Adama Science and Technology University', role: 'BSc Software Engineering', body: 'Graduated in 2026. Coursework in full-stack web development, algorithms and data structures, and object-oriented programming. Also completed IBM\'s Full Stack course.' },
]

const services: { title: string; body: string; tags: string[] }[] = [
  { title: 'Full-stack apps & MVPs', body: 'Web apps and MVPs from database to UI, built to ship and to grow.', tags: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'FastAPI'] },
  { title: 'AI features in your product', body: 'Chatbots, content generation, and document processing inside your app.', tags: ['OpenAI API', 'Claude API', 'Prompt engineering', 'LLM evals'] },
  { title: 'AI agents & automation', body: 'Workflows that remove manual work: API integrations and scheduled reports.', tags: ['n8n', 'MCP', 'API integrations', 'Redis queues', 'Docker'] },
  { title: 'AI content pipelines', body: 'Image and video generation at scale, from prompt to finished asset.', tags: ['Image generation', 'Video generation', 'Batch pipelines'] },
]

const workSteps = [
  ['Understand', 'A short call or message to understand the goal'],
  ['Plan', 'A clear plan with milestones before I write code'],
  ['Update', 'Regular updates and demos, so there are no surprises'],
  ['Deliver', 'Clean, documented code you own, plus support after launch'],
]

const navItems = [
  ['overview', '01 Intro'],
  ['about', '02 About'],
  ['work', '03 Work'],
  ['evaluation', '04 Evals'],
  ['experience', '05 Experience'],
  ['services', '06 Services'],
  ['contact', '07 Contact'],
]

const footerGroups: { heading: string; links: [string, string, boolean?][] }[] = [
  { heading: 'Profiles', links: [['GitHub', GITHUB_URL, true], ['LinkedIn', LINKEDIN_URL, true], ['LeetCode', LEETCODE_URL, true], ['Codeforces', CODEFORCES_URL, true]] },
  { heading: 'Contact', links: [['Email', `mailto:${EMAIL}`], ['Resume (PDF)', RESUME_PATH]] },
  { heading: 'Sections', links: [['About', '#about'], ['Work', '#work'], ['Evals', '#evaluation'], ['Experience', '#experience'], ['Services', '#services']] },
]

const container = 'mx-auto w-full max-w-[1280px] px-4 tab:px-6'

function TitleBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="retro-titlebar">
      <span className="min-w-0 truncate">{children}</span>
      <span className="retro-titlebar-ornament" aria-hidden="true"><i /><i /><i /></span>
    </div>
  )
}

function SectionHeading({ id, number, title, intro }: { id: string; number: string; title: string; intro?: string }) {
  return (
    <div className="mb-8 inline-block max-w-2xl border-2 border-ink bg-white px-5 py-3 shadow-[5px_5px_0_#000]">
      <p className="font-mono text-xs uppercase tracking-[0.12em]">{number}</p>
      <h2 id={id} className="font-display text-3xl font-extrabold tracking-[-0.02em] tab:text-4xl">{title}</h2>
      {intro && <p className="mt-1 text-[15px]">{intro}</p>}
    </div>
  )
}

function CodeWindow({ title, status, pass, code, tags }: { title: string; status: string; pass: boolean; code: string; tags: string[] }) {
  return (
    <div className="retro-window flex min-w-0 flex-col">
      <TitleBar>{title}</TitleBar>
      <p className={`mt-1 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wide ${pass ? 'bg-desktop text-white' : 'bg-emphasis text-ink'}`}>{status}</p>
      <pre className="retro-well mt-1 min-h-[300px] flex-1 overflow-x-auto p-4 font-mono text-[13px] leading-[1.6]"><code>{code}</code></pre>
      <ul className="flex flex-wrap gap-1.5 px-1 pb-1 pt-2" aria-label={`${title} findings`}>
        {tags.map((tag) => <li key={tag} className="retro-tag">{tag}</li>)}
      </ul>
    </div>
  )
}

const code = (text: string) => <code className="bg-window px-1 font-mono text-[14px]">{text}</code>

const rationale: { title: string; body: React.ReactNode }[] = [
  { title: 'The bug', body: <>The response stores each value in {code('seen')} before looking up its complement, so an element can pair with itself. {code('find_pair([3, 2, 4], 6)')} returns {code('[0, 0]')} instead of {code('[1, 2]')}. It looks right on most inputs, which is why it&apos;s easy to approve.</> },
  { title: 'The fix', body: <>Look up the complement first, then record the current value. That&apos;s a one-line reorder: complexity stays O(N) time and O(N) space, and duplicates like {code('[3, 3], 6')} now return {code('[0, 1]')}.</> },
  { title: 'Tests', body: <>Target equal to twice an element {code('[3, 2, 4] → 6')}, duplicates {code('[3, 3] → 6')}, no solution {code('[1, 2] → 7')}, empty input, and negatives {code('[-1, 4] → 3')}. The original fails the first two.</> },
]

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-window shadow-[inset_0_2px_0_#fff]">
        <nav aria-label="Primary navigation" className={`${container} flex items-center justify-between gap-3 py-2`}>
          <a href="#overview" className="retro-key min-h-9! px-3! font-mono" aria-label="Nibru, home"><span className="text-titlebar">NIBRU</span><span aria-hidden="true">/</span>ENG</a>
          <ul className="hidden items-center gap-0.5 wide:flex">
            {navItems.map(([id, label]) => <li key={id}><a href={`#${id}`} className="block px-2 py-1.5 font-mono text-xs uppercase tracking-wide no-underline hover:bg-titlebar hover:text-white">{label}</a></li>)}
          </ul>
          <a href="#work" className="retro-key retro-key-primary min-h-9! whitespace-nowrap">See my work <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </nav>
      </header>

      <main>
        <section id="overview" aria-labelledby="hero-title" className="scroll-mt-20 pb-12 pt-8 tab:pt-12">
          <div className={`${container} grid grid-cols-1 gap-6 tab:grid-cols-12 tab:gap-x-5`}>
            <div className="retro-window max-tab:mr-3 tab:col-span-8">
              <TitleBar>Nibru Kefyalew Tessema — Full-Stack AI Developer</TitleBar>
              <div className="mt-1 bg-highlight px-5 py-7 xs:px-8 wide:px-10 wide:py-10">
                <p className="font-mono text-xs uppercase tracking-[0.12em]">Full-Stack AI Developer · Next.js, Node.js · AI Agents &amp; Automation</p>
                <h1 id="hero-title" className="mt-4 font-display text-[clamp(40px,10.5vw,62px)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] wide:text-[94px]">I build full-stack apps and AI <span className="text-accent">that remove manual work.</span></h1>
                <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.45]">For startups and growing businesses: <strong>Next.js and Node.js products</strong>, <strong>AI features inside your app</strong>, and <strong>workflows that remove manual work</strong>, delivered on time and in a form clients can actually use.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#work" className="retro-key retro-key-primary">See my work <ArrowUpRight className="size-4" aria-hidden="true" /></a>
                  <a href={RESUME_PATH} download className="retro-key" data-private><ArrowDownToLine className="size-4" aria-hidden="true" /> Download resume</a>
                </div>
              </div>
            </div>

            <div className="retro-window self-start max-tab:ml-3 tab:col-span-4 tab:mt-14">
              <TitleBar>Quick facts</TitleBar>
              <div className="p-2">
                <dl className="retro-well grid grid-cols-2 gap-x-4 gap-y-5 bg-black! px-4 py-5 text-white tab:grid-cols-1">
                  {facts.map(([value, label, sub]) => <div key={label} className="flex flex-col"><dt className="order-2 mt-1 text-sm">{label}</dt><dd className="order-1 font-display text-3xl font-extrabold text-highlight">{value}</dd><dd className="order-3 font-mono text-xs text-[#c8c8c8]">{sub}</dd></div>)}
                </dl>
                <p className="mt-2 flex items-center justify-between px-1 font-mono text-xs"><span>Addis Ababa, Ethiopia</span><span>remote-ready</span></p>
              </div>
            </div>

            <p className="retro-pattern-pink flex items-center gap-3 border-2 border-ink px-4 py-3 font-mono text-sm font-medium uppercase tracking-wide shadow-[5px_5px_0_#000] tab:col-span-11 tab:col-start-2">
              <span className="retro-ticker-arrow" aria-hidden="true">►</span>
              <span className="bg-emphasis px-1">Available for freelance projects &amp; full-stack AI roles</span>
            </p>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 py-12">
          <div className={`${container} grid grid-cols-1 gap-6 tab:grid-cols-12`}>
            <div className="retro-window max-tab:mr-3 tab:col-span-8 tab:row-start-1 wide:col-start-2">
              <TitleBar>About — README.txt</TitleBar>
              <div className="retro-well mt-1 px-5 py-6 xs:px-8">
                <p className="font-mono text-xs uppercase tracking-[0.12em]">02 · About</p>
                <h2 id="about-title" className="mt-2 max-w-[22ch] font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] tab:text-[40px]">Engineer first. AI and automation on top.</h2>
                <p className="mt-4 max-w-[60ch]">I&apos;m a software engineer (BSc in Software Engineering, Adama Science and Technology University, 2026), and I&apos;ve completed IBM&apos;s Full Stack course. I&apos;ve worked as a backend developer at Intertechub, and on Upwork I&apos;ve delivered 27 AI projects with 100% Job Success, so I know how to turn AI tools into something clients can actually use, on time.</p>
                <p className="mt-3 max-w-[60ch]">Through A2SV I solved 500+ algorithm problems, and as an AI code evaluator I review LLM-generated code for model training. That&apos;s why the AI features I ship come with tests, not guesses.</p>
              </div>
            </div>
            <div className="retro-window z-10 self-start max-tab:ml-3 tab:col-span-4 tab:col-start-9 tab:row-start-1 tab:mt-28">
              <TitleBar>How I work</TitleBar>
              <ol className="grid gap-1 p-1">
                {workSteps.map(([title, body], index) => <li key={title} className="retro-well flex items-start gap-3 px-3 py-3"><span className="flex size-8 shrink-0 items-center justify-center bg-titlebar font-mono text-sm font-medium text-white">0{index + 1}</span><span><span className="block font-bold">{title}</span><span className="block text-[15px]">{body}</span></span></li>)}
              </ol>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pt-12">
          <div className={container}>
            <SectionHeading id="work-title" number="03 · Work" title="What I’ve built" intro="Automation and AI systems that do real work, not demos." />
            <div className="grid grid-cols-1 gap-8 tab:grid-cols-12">
              {nowBuilding.map(({ status, title, body, tags, url }, index) => (
                <article key={title} className={`retro-window ${index === 0 ? 'max-tab:mr-3 tab:col-span-11 wide:col-span-9' : 'max-tab:ml-3 tab:col-span-10 tab:col-start-3 wide:col-span-8 wide:col-start-5'}`}>
                  <TitleBar>{index === 0 ? 'Recent build' : 'Featured project'}</TitleBar>
                  <div className="mt-1 grid gap-1 wide:grid-cols-[1fr_250px]">
                    <div className="retro-well px-5 py-5">
                      <p className={`inline-block px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-wide ${index === 0 ? 'bg-desktop text-white' : 'bg-accent text-white'}`}>{status}</p>
                      <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.01em]">{title}</h3>
                      <p className="mt-3 max-w-[62ch]">{body}</p>
                    </div>
                    <div className="px-3 py-3">
                      <h4 className="font-mono text-xs font-medium uppercase tracking-wide">Stack</h4>
                      <ul className="mt-2 flex flex-wrap gap-1.5">{tags.map(tag => <li key={tag} className="retro-tag">{tag}</li>)}</ul>
                      {url && <a href={url} target="_blank" rel="noreferrer" className="retro-key mt-4 min-h-9! w-full">View repo<span className="sr-only">: {title} (opens in a new tab)</span> <ArrowUpRight className="size-4" aria-hidden="true" /></a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="projects" className="mt-14 scroll-mt-20 border-y-2 border-ink bg-desktop py-10">
            <div className={container}>
              <h3 className="inline-block border-2 border-ink bg-white px-3 py-1 font-mono text-sm font-medium uppercase tracking-wide shadow-[4px_4px_0_#000]">Other projects</h3>
              <div className="mt-6 grid gap-6 xs:grid-cols-2 wide:grid-cols-4">
                {projects.map(({ title, body, tags, url }, index) => (
                  <article key={title} className="retro-window flex flex-col">
                    <TitleBar>{`Project ${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`}</TitleBar>
                    <div className="retro-well mt-1 flex flex-1 flex-col px-4 py-4">
                      <h4 className="font-display text-lg font-extrabold leading-snug">{title}</h4>
                      <p className="mt-2 flex-1 text-[15px]">{body}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">{tags.map(tag => <li key={tag} className="retro-tag">{tag}</li>)}</ul>
                    </div>
                    <div className="px-1 pb-1 pt-2">
                      {url
                        ? <a href={url} target="_blank" rel="noreferrer" className="retro-key min-h-9! w-full">View repo<span className="sr-only">: {title} (opens in a new tab)</span> <ArrowUpRight className="size-4" aria-hidden="true" /></a>
                        : <p className="px-2 py-2 text-center font-mono text-xs uppercase tracking-wide">Private repo</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="evaluation" aria-labelledby="eval-title" className="scroll-mt-20 py-12 tab:py-16">
          <div className={container}>
            <SectionHeading id="eval-title" number="04 · Evals" title="How I evaluate LLM-generated code" intro="A typical review: find the bug, prove it with a failing test, then write the fix and the rationale." />
            <div className="retro-window">
              <TitleBar>Code review — two_sum.py</TitleBar>
              <p className="retro-well mt-1 px-4 py-3 font-mono text-[13px]"><strong>Task:</strong> Return the indices of two different elements that sum to target, in O(N).</p>
              <div className="grid grid-cols-1 gap-6 p-3 wide:grid-cols-2">
                <CodeWindow title="model_response.py" status="Fail · 3/5 tests" pass={false} code={failedCode} tags={['Element pairs with itself', '[3, 2, 4], 6 → [0, 0]', 'Order-of-operations bug']} />
                <CodeWindow title="corrected.py" status="Pass · 5/5 tests" pass code={goldCode} tags={['O(N) time, O(N) space', 'Type hints', 'Handles duplicates']} />
              </div>
              <details className="group m-1 mt-0" open>
                <summary className="retro-key w-full cursor-pointer list-none justify-between! [&::-webkit-details-marker]:hidden">Rationale <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                <ol className="mt-1 grid gap-3 p-2 wide:grid-cols-3">
                  {rationale.map(({ title, body }, index) => (
                    <li key={title} className="retro-well px-4 py-4">
                      <div className="flex items-center gap-3"><span className="flex size-8 shrink-0 items-center justify-center bg-titlebar font-mono text-sm font-medium text-white">0{index + 1}</span><h3 className="font-bold">{title}</h3></div>
                      <div className="retro-progress retro-well mt-3" aria-hidden="true">{[0, 1, 2].map(step => <span key={step} data-off={step > index ? '' : undefined} />)}</div>
                      <p className="mt-3 text-[15px]">{body}</p>
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="scroll-mt-20 py-12">
          <div className={container}>
            <SectionHeading id="experience-title" number="05 · Experience" title="Where I’ve worked" />
            <div className="retro-window">
              <TitleBar>Experience &amp; education</TitleBar>
              <ul className="mt-1 grid gap-1">
                {experience.map(({ period, company, role, body }) => (
                  <li key={company} className="retro-well grid gap-x-6 gap-y-1 px-4 py-4 wide:grid-cols-[150px_280px_1fr] wide:items-baseline">
                    <span className="font-mono text-xs uppercase tracking-wide">{period}</span>
                    <div><h3 className="font-display text-xl font-extrabold leading-tight">{company}</h3><p className="font-mono text-xs font-medium uppercase tracking-wide text-accent">{role}</p></div>
                    <p className="mt-1 text-[15px] wide:mt-0">{body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 tab:grid-cols-12">
              <div className="retro-window max-tab:mr-3 tab:col-span-7">
                <TitleBar>Where I work from</TitleBar>
                <div className="mt-1"><GlobalContactMap /></div>
              </div>
              <div className="retro-window self-start max-tab:ml-3 tab:col-span-5 tab:mt-10">
                <TitleBar>Remote work</TitleBar>
                <div className="px-4 py-4">
                  <h3 className="font-display text-2xl font-extrabold leading-tight">One desk. Every timezone.</h3>
                  <p className="mt-2 text-[15px]">Comfortable working async with distributed teams: clear written updates, overlap where it matters, and work that doesn&apos;t wait on meetings.</p>
                  <dl className="mt-4 grid grid-cols-2 gap-2">
                    <div className="retro-well px-3 py-2"><dt className="font-mono text-xs uppercase">Base</dt><dd className="font-bold">Addis Ababa, ET</dd></div>
                    <div className="retro-well px-3 py-2"><dt className="font-mono text-xs uppercase">Coverage</dt><dd className="font-bold">UTC−08 → UTC+09</dd></div>
                  </dl>
                  <p className="mt-4 font-mono text-xs font-medium uppercase tracking-wide">● Open to remote roles</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title" className="scroll-mt-20 border-y-2 border-ink bg-highlight py-12">
          <div className={container}>
            <SectionHeading id="services-title" number="06 · Services" title="What I build" intro="Four kinds of work, one engineer from plan to launch." />
            <div className="grid gap-6 xs:grid-cols-2 wide:grid-cols-4">
              {services.map(({ title, body, tags }) => (
                <div key={title} className="retro-window flex flex-col">
                  <TitleBar><h3>{title}</h3></TitleBar>
                  <p className="retro-well mt-1 flex-1 px-3 py-3 text-[15px]">{body}</p>
                  <ul className="flex flex-wrap gap-1.5 px-2 py-3">{tags.map(tag => <li key={tag} className="retro-tag">{tag}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16">
          <div className={`${container} grid grid-cols-1 tab:grid-cols-12`}>
            <div className="retro-window tab:col-span-10 tab:col-start-2 wide:col-span-7 wide:col-start-3">
              <TitleBar>Contact</TitleBar>
              <div className="px-5 py-6 xs:px-7">
                <p className="font-mono text-xs uppercase tracking-[0.12em]">07 · Contact</p>
                <h2 id="contact-title" className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] tab:text-[40px]">Tell me what you&apos;re building.</h2>
                <p className="mt-3 max-w-[60ch] text-[15px]" data-private>Send me the goal, and I&apos;ll reply with how I&apos;d approach it. Available for freelance projects and full-stack AI roles. Based in Addis Ababa, Ethiopia; remote-first and comfortable across timezones.</p>
                <p className="mt-3 max-w-[60ch] text-[15px]" data-upwork-only>Invite me to your job on Upwork with the goal, and I&apos;ll reply there with how I&apos;d approach it. Based in Addis Ababa, Ethiopia; remote-first and comfortable across timezones.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`mailto:${EMAIL}`} className="retro-key retro-key-primary" data-private><Mail className="size-4" aria-hidden="true" /> {EMAIL}</a>
                  <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="retro-key">GitHub</a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="retro-key" data-private>LinkedIn</a>
                  <a href={LEETCODE_URL} target="_blank" rel="noreferrer" className="retro-key">LeetCode</a>
                  <a href={CODEFORCES_URL} target="_blank" rel="noreferrer" className="retro-key">Codeforces</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-window shadow-[inset_0_2px_0_#fff]">
        <div className={`${container} grid grid-cols-2 gap-x-6 gap-y-8 py-10 tab:grid-cols-4`}>
          {footerGroups.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading} {...(heading === 'Contact' ? { 'data-private': '' } : {})}>
              <h2 className="flex items-center gap-2 font-bold"><Folder className="size-5 fill-highlight" aria-hidden="true" /> {heading}</h2>
              <ul className="mt-2 grid pl-7 text-[15px]">
                {links.map(([label, href, external]) => <li key={label} {...(label === 'LinkedIn' ? { 'data-private': '' } : {})}><a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...(href === RESUME_PATH ? { download: true } : {})} className="inline-block py-1.5 underline underline-offset-2">{label}</a></li>)}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 font-mono text-xs leading-relaxed tab:col-span-1">
            <p>© 2026 Nibru Kefyalew Tessema</p>
            <p className="mt-1">Built with Next.js · hosted on GitHub Pages</p>
          </div>
        </div>
      </footer>
    </>
  )
}
