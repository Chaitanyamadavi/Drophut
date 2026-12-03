import { useEffect, useState } from "react";
import CreatePipe from "./components/CreatePipe";
import JoinPipe from "./components/JoinPipe";
import Home from "./components/Home";
import TermsModal from "./components/TermsModal";
import { readSession } from "./components/pipeSignaling";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";

type Page = "home" | "send" | "join" | "how";
const CONSENT_KEY = "drophut-terms-accepted";

function App() {
  const [page, setPage] = useState<Page>(() => readSession("sender") ? "send" : readSession("receiver") ? "join" : window.location.hash === "#how-it-works" ? "how" : "home");
  const [pendingPage, setPendingPage] = useState<Page | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => setPage((current) => current === "how" || current === "home" ? window.location.hash === "#how-it-works" ? "how" : "home" : current);
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function enterFlow(nextPage: "send" | "join") {
    if (window.location.hash === "#how-it-works") window.history.replaceState(null, "", window.location.pathname + window.location.search);
    try {
      if (sessionStorage.getItem(CONSENT_KEY) === "accepted") {
        setPage(nextPage);
        return;
      }
    } catch {
      // If session storage is unavailable, require consent for this attempt.
    }
    setPendingPage(nextPage);
    setTermsOpen(true);
  }

  function acceptTerms() {
    try {
      sessionStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // Consent still applies for this navigation if storage is unavailable.
    }
    if (pendingPage) setPage(pendingPage);
    setPendingPage(null);
    setTermsOpen(false);
  }

  function cancelTerms() {
    setPendingPage(null);
    setTermsOpen(false);
  }

  let content;
  if (page === "send") {
    content = <CreatePipe onHome={() => setPage("home")} />;
  } else if (page === "join") {
    content = <JoinPipe onHome={() => setPage("home")} />;
  } else if (page === "how") {
    content = <HowItWorks onHome={() => { window.history.replaceState(null, "", window.location.pathname + window.location.search); setPage("home"); }} onSend={() => enterFlow("send")} onJoin={() => enterFlow("join")} />;
  } else {
    content = <Home onSend={() => enterFlow("send")} onJoin={() => enterFlow("join")} onHow={() => { window.location.hash = "how-it-works"; setPage("how"); }} />;
  }

  return (
    <div className="site-shell">
      {content}
      <Footer />
      {termsOpen && <TermsModal onAccept={acceptTerms} onClose={cancelTerms} />}
    </div>
  );
}

export default App;
