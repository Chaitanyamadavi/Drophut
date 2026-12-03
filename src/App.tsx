import { useEffect, useState } from "react";
import CreatePipe from "./components/CreatePipe";
import JoinPipe from "./components/JoinPipe";
import Home from "./components/Home";
import TermsModal from "./components/TermsModal";
import { readSession } from "./components/pipeSignaling";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import Numbers from "./components/Numbers";
import PublicHeader, { type PublicPage } from "./components/PublicHeader";
import { registerVisitor } from "./components/statsClient";

type Flow = "send" | "join";
const CONSENT_KEY = "drophut-terms-accepted";

function getPublicPage(): PublicPage {
  const path = window.location.pathname.replace(/\/(?:index\.html)?$/, "");
  if (path === "/how-it-works") return "how";
  if (path === "/numbers") return "numbers";
  return "home";
}

function App() {
  const page = getPublicPage();
  const [flow, setFlow] = useState<Flow | null>(() => {
    if (page !== "home") return null;
    if (readSession("sender")) return "send";
    if (readSession("receiver")) return "join";
    return null;
  });
  const [pendingFlow, setPendingFlow] = useState<Flow | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    void registerVisitor();
  }, []);

  function enterFlow(nextFlow: Flow) {
    try {
      if (sessionStorage.getItem(CONSENT_KEY) === "accepted") {
        setFlow(nextFlow);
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
    if (pendingFlow) setFlow(pendingFlow);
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
  } else if (page === "how") {
    content = <HowItWorks />;
  } else if (page === "numbers") {
    content = <Numbers />;
  } else {
    content = <Home onSend={() => enterFlow("send")} onJoin={() => enterFlow("join")} />;
  }

  return (
    <div className="site-shell">
      {!flow && <PublicHeader page={page} />}
      {content}
      <Footer />
      {termsOpen && <TermsModal onAccept={acceptTerms} onClose={cancelTerms} />}
    </div>
  );
}

export default App;
