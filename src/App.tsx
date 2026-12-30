import { useState } from 'react';

type Page =
  | 'Home'
  | 'New Round'
  | 'Courses'
  | 'Statistics'
  | 'History'
  | 'Players';

const navigation: Page[] = [
  'Home',
  'New Round',
  'Courses',
  'Statistics',
  'History',
  'Players'
];

const icons: Record<Page, string> = {
  Home: '⌂',
  'New Round': '+',
  Courses: '⚑',
  Statistics: '▥',
  History: '◷',
  Players: '♙'
};

function App() {
  const [page, setPage] = useState<Page>('Home');

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-icon">⛳</span>
          <span>ShotCard</span>
        </div>
        <span className="version">v0.1</span>
      </header>

      <main className="main">
        {page === 'Home' ? (
          <>
            <section className="welcome">
              <p className="eyebrow">YOUR GOLF COMPANION</p>
              <h1>Play better golf.</h1>
              <p>
                Track your rounds, understand your game
                and discover where you can improve.
              </p>

              <button
                className="primary-button"
                onClick={() => setPage('New Round')}
              >
                + Start New Round
              </button>
            </section>

            <section className="section">
              <h2>Your Dashboard</h2>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Rounds Played</span>
                  <strong>0</strong>
                </div>

                <div className="stat-card">
                  <span>Average Score</span>
                  <strong>--</strong>
                </div>

                <div className="stat-card">
                  <span>Avg Stableford</span>
                  <strong>--</strong>
                </div>

                <div className="stat-card">
                  <span>Fairways Hit</span>
                  <strong>--</strong>
                </div>
              </div>
            </section>

            <section className="section">
              <h2>Quick Access</h2>

              <div className="quick-grid">
                <button onClick={() => setPage('Courses')}>
                  <span>⚑</span>
                  Courses
                </button>

                <button onClick={() => setPage('Statistics')}>
                  <span>▥</span>
                  Statistics
                </button>

                <button onClick={() => setPage('History')}>
                  <span>◷</span>
                  Round History
                </button>

                <button onClick={() => setPage('Players')}>
                  <span>♙</span>
                  Players
                </button>
              </div>
            </section>
          </>
        ) : (
          <section className="placeholder">
            <div className="placeholder-icon">{icons[page]}</div>
            <h1>{page}</h1>
            <p>
              This section will be developed in the next
              stages of ShotCard.
            </p>

            <button
              className="secondary-button"
              onClick={() => setPage('Home')}
            >
              Back to Dashboard
            </button>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            key={item}
            className={page === item ? 'active' : ''}
            onClick={() => setPage(item)}
            aria-current={page === item ? 'page' : undefined}
          >
            <span className="nav-icon">{icons[item]}</span>
            <span className="nav-label">
              {item === 'New Round' ? 'Play' : item}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
