export function LegalPage({ type }) {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      body: [
        'We store only your account details (name, email, hashed password), plan status, device trial hash, and usage seconds needed to meter your 30-minute free trial and paid plans.',
        'Meeting transcripts, answers, chat history, and personal resume profiles saved inside the CloakCue Desktop App stay encrypted locally on your device.',
        'Audio and screenshots sent during active AI or speech requests are processed securely via encrypted connections and are never sold to third parties.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      body: [
        'Each new device and account is eligible for one 30-minute free trial. Creating duplicate accounts to bypass trial limits is prohibited.',
        'Subscriptions grant monthly or quarterly usage hours as listed on the Pricing page. You are responsible for complying with local laws and meeting recording/transcription policies.',
      ],
    },
    refund: {
      title: 'Refund & Cancellation Policy',
      body: [
        'You can cancel subscription auto-renewal anytime from your Dashboard; remaining hours stay active until the end of your billing period.',
        'If a payment failed to activate your plan or you experienced a technical billing issue within 7 days of purchase, contact support@cloakcue.app for a prompt refund.',
      ],
    },
  }[type];

  return (
    <main className="container section">
      <div className="card" style={{ maxWidth: 760, margin: '0 auto', padding: 28 }}>
        <h1 style={{ fontSize: 30, marginBottom: 16 }}>{content.title}</h1>
        {content.body.map((para, i) => (
          <p key={i} style={{ marginBottom: 12, fontSize: 15 }}>{para}</p>
        ))}
      </div>
    </main>
  );
}
