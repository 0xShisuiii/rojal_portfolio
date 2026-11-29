import Phone from "../components/Phone";
import CopyButton from "../components/CopyButton";
import { profile, reels, heroReelIds, caseReelId, steps, services, contact } from "../data/portfolio";

const byId = (id) => reels.find((r) => r.id === id);
const linkProps = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function Home() {
  const caseReel = byId(caseReelId);
  const h = profile.headline;
  return (
    <>
      <nav>
        <div className="wrap">
          <a className="brand" href="#top">
            <img className="avatar" src={profile.photo} alt="" />
            {profile.name}<span>.</span>
          </a>
          <ul>
            <li><a className="l" href="#reels">Reels</a></li>
            <li><a className="l" href="#process">Process</a></li>
            <li><a className="l" href="#case">Case study</a></li>
            <li><a className="l" href="#creator">Services</a></li>
            <li><a className="l" href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main className="wrap" id="top">
        <header className="hero">
          <div>
            <div className="eyebrow mono"><span>{profile.roles[0]}</span><span>/</span><span>{profile.roles[1]}</span></div>
            <h1>{h.before}<span className="hl">{h.a}</span>{h.middle}<span className="hl">{h.b}</span>{h.after}</h1>
            <p className="lede">{profile.lede}</p>
            <div className="chips" aria-label="Industries">
              {profile.industries.map((i) => <span className="chip" key={i}>{i}</span>)}
            </div>
            <div className="cta">
              <a className="btn primary" href="#reels">Watch the Reels</a>
              <a className="btn ghost" href="#contact">Work with me</a>
            </div>
          </div>
          <div className="stage" aria-hidden="true">
            {heroReelIds.map((id) => <Phone key={id} id={id} dur={byId(id)?.dur} />)}
          </div>
        </header>

        <section id="reels">
          <div className="sec-head">
            <div><span className="tag mono">Selected work</span><h2>Reels I made for brands</h2></div>
            <p>Each card plays a short muted loop. Tap a Reel to watch the full video on Instagram.</p>
          </div>
          <div className="reels">
            {reels.map((r) => (
              <article className="reel" key={r.id}>
                <Phone id={r.id} dur={r.dur} href={r.link} label={`Watch ${r.title} on Instagram`} />
                <div className="meta mono">{r.brand} · {r.industry}</div>
                <h3>{r.title}</h3>
                <div className="roles">{r.roles.map((x) => <span key={x}>{x}</span>)}</div>
                <div className="result"><b>+</b> {r.result}</div>
                <a className="watch" href={r.link} {...linkProps(r.link)}>Watch on Instagram <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
          <p className="note">Dashed boxes are placeholders. Replace them with real views, reach, saves or follower growth.</p>
        </section>

        <section id="process">
          <div className="sec-head">
            <div><span className="tag mono">How I work</span><h2>From brief to better next video</h2></div>
            <p>The same six steps on every account, whether it is a hospital, a game or a learning app.</p>
          </div>
          <div className="timeline">
            {steps.map(([t, d], i) => (
              <div className="step" key={t}><span className="mono">Step {i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section id="case">
          <div className="sec-head">
            <div><span className="tag mono">Case study template</span><h2>One project, told in full</h2></div>
            <p>Pick the Reel you are proudest of and fill the three boxes. Keep each answer to two or three lines.</p>
          </div>
          <div className="case">
            <Phone id={caseReel.id} dur={caseReel.dur} />
            <div>
              <h3 className="case-title">{caseReel.brand}: {caseReel.title}</h3>
              <div className="cols">
                <div className="slot"><span className="mono">The brief</span><h3>What the brand needed</h3><p>One line on the goal and the audience. Example: explain a new feature to first-time users.</p></div>
                <div className="slot"><span className="mono">What I did</span><h3>Idea and execution</h3><p>The hook, the script angle, the captions and the SEO choices you made, and why.</p></div>
                <div className="slot"><span className="mono">The result</span><h3>What changed</h3><p>What you learned from the insights and what you would do next time.</p></div>
              </div>
              <div className="kpis">
                {["Views", "Reach", "Saves and shares", "Followers gained"].map((k) => (
                  <div className="kpi" key={k}><b>—</b><span>{k}</span></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="creator">
          <div className="sec-head">
            <div><span className="tag mono">Services</span><h2>What I can do for your brand</h2></div>
            <p>Plans, scripts and captions that keep a brand's voice simple and clear.</p>
          </div>
          <div className="sides">
            <div className="side">
              <span className="mono" style={{ color: "var(--muted)" }}>For brands</span>
              <h3>Content strategy and storytelling</h3>
              <ul>{services.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="about">
            <div className="about-head">
              <img className="portrait" src={profile.photo} alt={profile.photoAlt} width="720" height="960" />
              <div>
                <span className="tag mono">About</span>
                <h2 style={{ fontSize: "clamp(30px,4.4vw,48px)", fontWeight: 800 }}>Hi, I'm <span className="hl">{profile.name}</span></h2>
              </div>
            </div>
            <div>
              {profile.about.map((p) => <p key={p}>{p}</p>)}
              <div className="traits">{profile.traits.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="contact" style={{ borderTop: 0, paddingTop: 24 }}>
          <div className="contact">
            <h2>Have a brand to grow? Let's make the <span className="hl">next Reel</span>.</h2>
            <div className="rows">
              {contact.map((c) => (
                <div className="row" key={c.label}>
                  <span className="mono">{c.label}</span>
                  <span>{c.value}</span>
                  <CopyButton text={c.value} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="mono"><span>{profile.name} · Social media and content</span><span>Portfolio 2026</span></footer>
      </main>
    </>
  );
}
