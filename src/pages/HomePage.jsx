import { Link } from 'react-router-dom';
import { detectOS } from '../lib/api';

const FEATURES = [
  {
    tag: 'Stealth Capture',
    title: 'Hidden From Screen Share',
    desc: 'Uses native OS window protection so your assistant, snips, and teleprompter stay invisible on Zoom, Google Meet, and Teams shares.',
  },
  {
    tag: 'Dual-Channel Audio',
    title: 'Interviewer vs. You Labels',
    desc: 'Separates meeting loopback audio from your mic so every transcript line is tagged [Interviewer] or [You], targeting the exact question asked.',
  },
  {
    tag: 'Snip & Watch',
    title: '5-Screenshot Snip & Auto-Watch',
    desc: 'Drag-snip up to 5 coding screens with a hidden OS cursor, grab silent full screenshots (Ctrl+Alt+F), or Watch your screen automatically.',
  },
  {
    tag: 'Speakable Script',
    title: 'Ready-to-Read Answers',
    desc: 'Streams natural first-person spoken scripts grounded in your saved resume/JD profile, plus 1-click Shorter, Example, Deeper, and Code It chips.',
  },
  {
    tag: 'Teleprompter',
    title: 'Mini Bar + Global Hotkeys',
    desc: 'Collapse into a transparent Mini bar near your webcam and control everything hands-free with Ctrl+Alt+A, S, F, W, C, M, and H.',
  },
  {
    tag: 'Memory & Review',
    title: 'Cross-Session Chat & Review',
    desc: 'Encrypted session history remembers past chats across sessions and generates post-interview feedback reports to sharpen your next round.',
  },
];

export function HomePage() {
  const os = detectOS();
  const osLabel = os === 'mac' ? 'Download for macOS' : 'Download for Windows';

  return (
    <main className="container">
      <section className="hero">
        <div>
          <div className="pill">30-Minute Free Trial · No Credit Card Required</div>
          <h1>Your Stealth Copilot for Live Technical Interviews &amp; Meetings.</h1>
          <p className="lead">
            Listens to your call, separates interviewer questions, reads shared code via Snip &amp; Watch, and streams natural spoken answers—hidden from screen shares.
          </p>
          <div className="heroCtas">
            <Link to="/download" className="btn primary lg">{osLabel}</Link>
            <Link to="/auth?mode=register" className="btn lg">Start 30-Min Free Trial</Link>
          </div>
          <div className="subNote">Works with Google Meet, Zoom, Microsoft Teams &amp; HackerRank · Windows 10/11 &amp; macOS</div>
        </div>

        <div className="mockWindow" aria-label="App preview">
          <div className="mockHeader">
            <strong>CloakCue Assistant</strong>
            <span className="mockBadge"><span className="mockDot" /> Listening · Hidden from Share</span>
          </div>
          <div className="mockPanel">
            <div><span className="mockSpk">[Interviewer]</span>How did you stop peak-load crashes in your ingestion pipeline?</div>
          </div>
          <div className="mockPanel">
            <div style={{ fontSize: 11, color: '#8b93a1' }}>Answer from my details · 0.5s</div>
            <div className="mockScript">
              In my current project, our legacy ingestion jobs were hitting memory spikes and MongoDB write contention during peak traffic.
              <br /><br />
              So basically I refactored them into async Redis and BullMQ worker pipelines handling over 10,000 daily records, which boosted throughput by 40% and stopped the crashes.
            </div>
            <div className="mockChips">
              <span className="mockChip">Re-answer</span>
              <span className="mockChip">Shorter (15s)</span>
              <span className="mockChip">Example</span>
              <span className="mockChip">Deeper</span>
              <span className="mockChip">Code It</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="sectionTitle">Everything You Need in a Live Call</h2>
        <p className="sectionSub">Built for low-latency speed, technical accuracy, and zero screen-share leaks.</p>
        <div className="grid3">
          {FEATURES.map((f) => (
            <div className="card" key={f.title}>
              <span className="iconTag">{f.tag}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="sectionTitle">How It Works in 3 Steps</h2>
        <p className="sectionSub">Up and running in under 2 minutes.</p>
        <div className="grid3">
          <div className="card">
            <span className="iconTag">Step 1</span>
            <h3>Download &amp; Install</h3>
            <p>Download the Windows (.exe) or macOS (.dmg) installer right from our Download page—just like installing Chrome.</p>
          </div>
          <div className="card">
            <span className="iconTag">Step 2</span>
            <h3>Sign In for 30-Min Free Trial</h3>
            <p>Create your free account, paste your resume into My Details, and test live calls with 30 minutes of included speech &amp; AI.</p>
          </div>
          <div className="card">
            <span className="iconTag">Step 3</span>
            <h3>Upgrade Anytime</h3>
            <p>Need more interview hours? Unlock Pro Monthly or Quarterly in 10 seconds via UPI or card—your app upgrades instantly.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
