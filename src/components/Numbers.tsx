import { useHomepageStats } from "./useHomepageStats";

export default function Numbers() {
  const { stats, loading } = useHomepageStats();
  const date = stats && new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(stats.visitorsSince));

  return (
    <section className="home-numbers" id="drophut-numbers" aria-labelledby="numbers-title">
      <div className="home-numbers-inner">
        <h2 id="numbers-title">DropHut in <em>numbers.</em></h2>
        {stats ? (
          <dl className="home-numbers-grid">
            <div className="home-number">
              <dt>Files transferred</dt>
              <dd>{stats.filesTransferred.toLocaleString("en-GB")}{stats.filesTransferred === 1000 ? "+" : ""}</dd>
              <dd className="home-number-note">Includes an estimated 1,000 earlier transfers. New completed files are counted individually.</dd>
            </div>
            <div className="home-number">
              <dt>Unique visitors</dt>
              <dd>{stats.uniqueVisitors.toLocaleString("en-GB")}</dd>
              <dd className="home-number-note">Counted from {date} using anonymous browser IDs.</dd>
            </div>
          </dl>
        ) : (
          <p className="home-numbers-status" role="status">{loading ? "Loading the latest numbers…" : "Numbers are unavailable right now. File transfers still work."}</p>
        )}
      </div>
    </section>
  );
}
