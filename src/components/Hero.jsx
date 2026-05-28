import SeasonSelector from "./SeasonSelector";
import SummaryStats from "./SummaryStats";

function Hero({ seasons, currentSeason, onSeasonChange, stats }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="row align-items-end g-4">
          <div className="col-lg-8">
            <div className="hero-badge">
              <i className="bi bi-trophy-fill text-warning" />
              Championship Dashboard
            </div>

            <h1 className="hero-title gradient-text">Open Wheel Trophy</h1>
          </div>

          <div className="col-lg-4">
            <SeasonSelector
              seasons={seasons}
              currentSeason={currentSeason}
              onSeasonChange={onSeasonChange}
            />
          </div>
        </div>

        <SummaryStats stats={stats} />
      </div>
    </section>
  );
}

export default Hero;
