const Privacy = () => {
  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="page-header text-center">
          <h1>Privacy & <span className="text-highlight">Cookies</span></h1>
          <p className="subtitle">We value transparency and privacy above all else.</p>
        </div>

        <div className="card" style={{ padding: '3rem' }}>
          <h2>1. Data Collection</h2>
          <p>
            When you visit Bulgaria Watch, we aim to collect as little information as possible. We do not use third-party tracking scripts like Google Analytics or Meta Pixels. We do maintain server logs for security purposes, which may temporarily record IP addresses, but these are routinely flushed and not used for identification.
          </p>

          <h2>2. Communications</h2>
          <p>
            If you contact us via our general inquiry form, we store your email only to reply. If you use the Secure Report portal, we strongly advise against including any PII (Personally Identifiable Information). Our Secure Report portal operates on a zero-knowledge methodology from our end. We only see what you explicitly send us.
          </p>

          <h2>3. Cookies</h2>
          <p>
            We use essential cookies purely to maintain site functionality (e.g., routing states). We do not use targeting or advertising cookies.
          </p>

          <h2>4. Information Sharing</h2>
          <p>
            We will never sell or share your personal data with third parties. Any journalistic material published based on leaks is thoroughly anonymized to protect sources.
          </p>

          <p style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Last Updated: April 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
