import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest, detectOS } from '../lib/api';

export function DownloadPage() {
  const detected = detectOS();
  const [info, setInfo] = useState({ version: '1.0.0', winUrl: '', macUrl: '', totalDownloads: 0 });
  const [startedOs, setStartedOs] = useState('');

  useEffect(() => {
    apiRequest('/api/downloads/info', { auth: false }).then(setInfo).catch(() => {});
  }, []);

  async function handleDownload(os) {
    setStartedOs(os);
    apiRequest('/api/downloads/track', { method: 'POST', body: { os }, auth: false }).catch(() => {});
    const targetUrl = os === 'mac' ? info.macUrl : info.winUrl;
    if (targetUrl) {
      const a = document.createElement('a');
      a.href = targetUrl;
      a.download = '';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  const primaryOs = detected;
  const secondaryOs = detected === 'mac' ? 'win' : 'mac';

  return (
    <main className="container section">
      <div className="card" style={{ maxWidth: 740, margin: '0 auto', textAlign: 'center', padding: 34 }}>
        <div className="pill">Version {info.version} · {info.totalDownloads} Downloads</div>
        <h1 style={{ fontSize: 34 }}>Download CloakCue Desktop</h1>
        <p className="lead" style={{ margin: '0 auto 24px' }}>
          Install in seconds and start your <strong>30-minute free trial</strong> immediately after signing in.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn primary lg" onClick={() => handleDownload(primaryOs)}>
            {primaryOs === 'mac' ? 'Download for macOS (.dmg)' : 'Download for Windows (.exe)'}
          </button>
          <button type="button" className="btn lg" onClick={() => handleDownload(secondaryOs)}>
            {secondaryOs === 'mac' ? 'macOS (.dmg)' : 'Windows (.exe)'}
          </button>
        </div>

        {startedOs && (
          <div className="alert ok" style={{ marginTop: 20, textAlign: 'left' }}>
            <strong>Download initiated for {startedOs === 'mac' ? 'macOS' : 'Windows'}!</strong>
            <div style={{ marginTop: 6 }}>
              1. Open the downloaded installer ({startedOs === 'mac' ? '.dmg' : '.exe'}).<br />
              2. Sign in with your <Link to="/auth" style={{ textDecoration: 'underline' }}>CloakCue account</Link> to activate your 30-minute free trial.<br />
              3. Join your call and click <strong>Start</strong>.
            </div>
          </div>
        )}
      </div>

      <div className="grid2" style={{ maxWidth: 740, margin: '24px auto 0' }}>
        <div className="card">
          <h3>Windows Requirements</h3>
          <p>Windows 10 or 11 (64-bit). System loopback meeting audio is captured automatically—no virtual cable needed.</p>
        </div>
        <div className="card">
          <h3>macOS Requirements</h3>
          <p>macOS 12+ (Apple Silicon / Intel). Uses BlackHole multi-output routing for system audio + Screen Recording permission.</p>
        </div>
      </div>
    </main>
  );
}
