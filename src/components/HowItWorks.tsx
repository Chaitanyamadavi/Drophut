import { useState, type CSSProperties } from "react";
import "../how.css";

type HowItWorksProps = { onHome: () => void; onSend: () => void; onJoin: () => void };

const STEPS = [
  { id: "send", title: "Open Drophut and tap Send", text: "Start on the device that has the files you want to share.", who: "On the sending device" },
  { id: "pick", title: "Select files, get a code", text: "Pick anything you like. Drophut creates a six-digit pipe code for you.", who: "On the sending device" },
  { id: "receive", title: "Enter the code, receive", text: "Open Drophut on the other device, enter the code, then start the transfer on the sender.", who: "On the receiving device" },
] as const;

const DEMO_CODE = ["4", "8", "2", "9", "1", "3"];
const index = (i: number) => ({ "--i": i }) as CSSProperties;

function StepVisual({ id }: { id: (typeof STEPS)[number]["id"] }) {
  if (id === "send") {
    return (
      <div className="mock mock-start" aria-hidden="true">
        <div className="mock-btn mock-btn-primary">Send Files <span>→</span><i className="mock-tap" /></div>
        <div className="mock-btn">Receive Files <span>→</span></div>
      </div>
    );
  }
  if (id === "pick") {
    return (
      <div className="mock mock-pick" aria-hidden="true">
        <ul className="mock-files">
          <li><b>▧</b>holiday.jpg<em>2.4 MB</em></li>
          <li><b>↗</b>notes.pdf<em>380 KB</em></li>
        </ul>
        <div className="mock-code">
          <span className="mock-label">YOUR PIPE CODE</span>
          <div className="mock-digits">{DEMO_CODE.map((digit, i) => <span key={i} style={index(i)}>{digit}</span>)}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="mock mock-receive" aria-hidden="true">
      <span className="mock-label">ENTER THE 6-DIGIT CODE</span>
      <div className="mock-inputs">{DEMO_CODE.map((digit, i) => <span key={i} style={index(i)}>{digit}</span>)}</div>
      <div className="mock-progress"><i /></div>
      <div className="mock-done"><span>✓</span> Received holiday.jpg</div>
    </div>
  );
}

function HowItWorks({ onHome, onSend, onJoin }: HowItWorksProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const advance = () => setActive((current) => (current + 1) % STEPS.length);

  return (
    <main className="app-shell how-page">
      <header className="home-topbar"><div className="home-wordmark"><img className="brand-logo" src="/hut-logo.png" alt="" />Drophut</div><button className="home-numbers-nav" onClick={onHome}>Home</button></header>
      <section className="how" id="how-it-works" aria-labelledby="how-title">
      <div
        className="how-inner"
        data-paused={paused}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="how-copy">
          <p className="home-kicker"><span aria-hidden="true" /> HOW IT WORKS</p>
          <h2 id="how-title">Three steps.<br /><span>No sign-up.</span></h2>
          <ol className="how-tabs">
            {STEPS.map((step, i) => (
              <li key={step.id}>
                <button
                  type="button"
                  className="how-tab"
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => setActive(i)}
                >
                  <span className="how-tab-num" aria-hidden="true">{i + 1}</span>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                  {i === active && <i className="how-tab-bar" key={active} onAnimationEnd={advance} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
          <div className="how-actions"><button className="button button-primary" onClick={onSend}>Send Files</button><button className="button button-secondary" onClick={onJoin}>Receive Files</button></div>
        </div>

        <div className="how-deck">
          {STEPS.map((step, i) => {
            const position = (i - active + STEPS.length) % STEPS.length;
            return (
              <article className="how-card" key={step.id} data-pos={position} aria-hidden={position !== 0}>
                <div className="how-card-body">
                  <header className="how-card-head">
                    <span className="how-card-step">STEP 0{i + 1}</span>
                    <span className="how-card-who">{step.who}</span>
                  </header>
                  <h3>{step.title}</h3>
                  <StepVisual id={step.id} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
      </section>
      <p className="how-privacy">Private by design. File contents travel directly between your devices. Drophut uses a signaling server to connect them; it does not store your files.</p>
    </main>
  );
}

export default HowItWorks;
