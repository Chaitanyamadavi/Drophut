import HowItWorks from "./HowItWorks";
import Numbers from "./Numbers";
import PublicHeader from "./PublicHeader";

type HomeProps = {
  onSend: () => void;
  onJoin: () => void;
};

function Home({ onSend, onJoin }: HomeProps) {
  return (
    <main className="app-shell home-shell">
      <div className="home-intro" id="home">
        <PublicHeader />
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-hero-copy">
            <p className="home-kicker"><span aria-hidden="true" /> DEVICE TO DEVICE FILE SHARING</p>
            <h1 id="home-title">Transfer anything.<br /><span>Anywhere.</span></h1>
            <p className="home-hero-description">Share files directly between your devices, wherever they are. Your files stay private: no server upload, no file storage on Drophut.</p>
            <div className="home-hero-steps" aria-label="Transfer features">
              <span><strong>No sign-up</strong></span>
              <span><strong>Private transfer</strong></span>
              <span><strong>Direct to device</strong></span>
            </div>
          </div>

          <div className="home-transfer-panel">
            <div className="home-panel-top"><span>READY WHEN YOU ARE</span><span className="home-panel-signal" aria-hidden="true"><i /><i /><i /></span></div>
            <div className="home-panel-icon" aria-hidden="true">↗</div>
            <h2>Start a transfer.</h2>
            <p>Choose how you want to connect your devices.</p>
            <div className="home-actions">
              <button className="button button-primary button-large" onClick={onSend}>Send Files <span aria-hidden="true">→</span></button>
              <button className="button button-secondary button-large" onClick={onJoin}>Receive Files <span aria-hidden="true">→</span></button>
            </div>
            <div className="home-panel-bottom">No account needed <span aria-hidden="true">·</span> Just a six-digit code</div>
          </div>
        </section>
      </div>

      <HowItWorks />
      <Numbers />
    </main>
  );
}

export default Home;
