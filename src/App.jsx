import { useEffect, useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DashboardToolbar from "./components/DashboardToolbar";
import ResultsSection from "./components/ResultsSection";
import StandingsSection from "./components/StandingsSection";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";

import { DEMO_DATA } from "./data/demoData";
import { loadCsv } from "./utils/csv";
import { getRoundsFromResults, matchesSearch } from "./utils/helpers";

const SHEET_URLS = {
  seasons:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlo0NaTYlKcLCXP5cXL-t9H1yn1dnIAtPM10eRSPrlitZWmvd-fSK3iBWtExIK1Jg6aoTt3G-VksS7/pub?gid=0&single=true&output=csv",
  results:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlo0NaTYlKcLCXP5cXL-t9H1yn1dnIAtPM10eRSPrlitZWmvd-fSK3iBWtExIK1Jg6aoTt3G-VksS7/pub?gid=896778941&single=true&output=csv",
  standings:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlo0NaTYlKcLCXP5cXL-t9H1yn1dnIAtPM10eRSPrlitZWmvd-fSK3iBWtExIK1Jg6aoTt3G-VksS7/pub?gid=1431144804&single=true&output=csv",
};

function App() {
  const [seasons, setSeasons] = useState([]);
  const [results, setResults] = useState([]);
  const [standings, setStandings] = useState([]);

  const [currentSeason, setCurrentSeason] = useState("");
  const [currentRound, setCurrentRound] = useState("");
  const [activeTab, setActiveTab] = useState("results");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadChampionshipData()
      .then((data) => {
        const sortedSeasons = [...data.seasons].sort(
          (a, b) => Number(b.season) - Number(a.season),
        );

        setSeasons(sortedSeasons);
        setResults(data.results);
        setStandings(data.standings);

        const defaultSeason = sortedSeasons[0]?.season || "";
        setCurrentSeason(defaultSeason);
      })
      .catch((err) => {
        setError(err.message || "Gagal memuat data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const seasonResults = useMemo(() => {
    return results.filter((item) => item.season === currentSeason);
  }, [results, currentSeason]);

  const seasonStandings = useMemo(() => {
    return standings
      .filter((item) => item.season === currentSeason)
      .sort((a, b) => Number(a.position) - Number(b.position));
  }, [standings, currentSeason]);

  const rounds = useMemo(() => {
    return getRoundsFromResults(seasonResults);
  }, [seasonResults]);

  useEffect(() => {
    if (!rounds.length) {
      setCurrentRound("");
      return;
    }

    const roundStillExists = rounds.some((item) => item.round === currentRound);

    if (!roundStillExists) {
      setCurrentRound(rounds[0].round);
    }
  }, [rounds, currentRound]);

  const filteredResults = useMemo(() => {
    return seasonResults.filter((item) => matchesSearch(item, search));
  }, [seasonResults, search]);

  const filteredStandings = useMemo(() => {
    return seasonStandings.filter((item) => matchesSearch(item, search));
  }, [seasonStandings, search]);

  const stats = useMemo(() => {
    const races = new Set(
      seasonResults.map((item) => `${item.round}-${item.race}`),
    );

    const drivers = new Set(
      [
        ...seasonResults.map((item) => item.driver),
        ...seasonStandings.map((item) => item.driver),
      ].filter(Boolean),
    );

    return {
      rounds: rounds.length,
      races: races.size,
      drivers: drivers.size,
      leader:
        `${seasonStandings[0]?.driver?.split(" ")[0]} - ${seasonStandings[0]?.driver?.split(" ")[1]}` ||
        "-",
    };
  }, [seasonResults, seasonStandings, rounds]);

  function handleSeasonChange(season) {
    setCurrentSeason(season);
    setSearch("");
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero
          seasons={seasons}
          currentSeason={currentSeason}
          onSeasonChange={handleSeasonChange}
          stats={stats}
        />

        <section className="pb-5">
          <div className="container">
            <div className="glass-card p-3 p-lg-4">
              <DashboardToolbar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                search={search}
                onSearchChange={setSearch}
              />

              {loading && <LoadingState />}
              {error && <ErrorState message={error} />}

              {!loading && !error && (
                <>
                  {activeTab === "results" && (
                    <ResultsSection
                      rounds={rounds}
                      currentRound={currentRound}
                      onRoundChange={setCurrentRound}
                      results={filteredResults}
                    />
                  )}

                  {activeTab === "standings" && (
                    <StandingsSection standings={filteredStandings} />
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

async function loadChampionshipData() {
  const configured = Object.values(SHEET_URLS).every(isConfigured);

  if (!configured) {
    return DEMO_DATA;
  }

  const [seasons, results, standings] = await Promise.all([
    loadCsv(SHEET_URLS.seasons),
    loadCsv(SHEET_URLS.results),
    loadCsv(SHEET_URLS.standings),
  ]);

  return {
    seasons,
    results,
    standings,
  };
}

function isConfigured(url) {
  return url && !url.includes("PASTE_CSV_URL");
}

export default App;
