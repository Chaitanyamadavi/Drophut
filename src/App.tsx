import { useState } from "react";
import CreatePipe from "./components/CreatePipe";
import JoinPipe from "./components/JoinPipe";
import Home from "./components/Home";
import TermsModal from "./components/TermsModal";
import { readSession } from "./components/pipeSignaling";
import Footer from "./components/Footer";
import PublicHeader from "./components/PublicHeader";

type Flow = "send" | "join";
const CONSENT_KEY = "drophut-terms-accepted";

function App() {
  const [flow, setFlow] = useState<Flow | null>(() => {
    if (readSession("sender")) return "send";
    if (readSession("receiver")) return "join";
    return null;
  });
  const [pendingFlow, setPendingFlow] = useState<Flow | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  function startFlow(nextFlow: Flow) {
    setFlow(nextFlow);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function enterFlow(nextFlow: Flow) {
    try {
      if (sessionStorage.getItem(CONSENT_KEY) === "accepted") {
        startFlow(nextFlow);
        return;
      }
    } catch {
      // If session storage is unavailable, require consent for this attempt.
    }
    setPendingFlow(nextFlow);
    setTermsOpen(true);
  }

  function acceptTerms() {
    try {
      sessionStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // Consent still applies for this navigation if storage is unavailable.
    }
    if (pendingFlow) startFlow(pendingFlow);
    setPendingFlow(null);
    setTermsOpen(false);
  }

  function cancelTerms() {
    setPendingFlow(null);
    setTermsOpen(false);
  }

  let content;
  if (flow === "send") {
    content = <CreatePipe onHome={() => setFlow(null)} />;
  } else if (flow === "join") {
    content = <JoinPipe onHome={() => setFlow(null)} />;
  } else {
    content = <Home onSend={() => enterFlow("send")} onJoin={() => enterFlow("join")} />;
  }

  return (
    <div className="site-shell">
      {!flow && <PublicHeader />}
      {content}
      <Footer />
      {termsOpen && <TermsModal onAccept={acceptTerms} onClose={cancelTerms} />}
    </div>
  );
}

export default App;
