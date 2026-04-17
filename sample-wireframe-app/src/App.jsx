import './App.css'

const metrics = [
  {
    label: 'Revenue',
    value: '$48.2k',
    change: '+12.4%',
    tone: 'positive',
  },
  {
    label: 'Active users',
    value: '8,421',
    change: '+5.1%',
    tone: 'positive',
  },
  {
    label: 'Conversion',
    value: '3.84%',
    change: '-0.8%',
    tone: 'neutral',
  },
]

const tasks = [
  { title: 'Finalize onboarding flow', owner: 'Priya', due: 'Today' },
  { title: 'Review billing edge cases', owner: 'Alex', due: 'Tomorrow' },
  { title: 'Ship mobile nav update', owner: 'Mina', due: 'Friday' },
]

const activity = [
  'New enterprise lead requested a demo',
  'Marketing updated pricing FAQ copy',
  'Two invoices were paid in the last hour',
  'A/B test B is currently outperforming control',
]

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-mark">S</div>
            <div>
              <strong>StudioFlow</strong>
              <p>Sample admin app</p>
            </div>
          </div>

          <nav className="nav-section">
            <a className="nav-item active" href="#overview">Overview</a>
            <a className="nav-item" href="#projects">Projects</a>
            <a className="nav-item" href="#team">Team</a>
            <a className="nav-item" href="#analytics">Analytics</a>
            <a className="nav-item" href="#settings">Settings</a>
          </nav>
        </div>

        <div className="upgrade-card">
          <p className="eyebrow">PROTOTYPE NOTE</p>
          <h3>Wireframe turned into UI</h3>
          <p>
            This starter is intentionally simple so it’s easy to restyle into
            a real product.
          </p>
          <button type="button">Customize next</button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1>Product performance</h1>
            <p className="subtitle">
              A sample responsive web app generated from a generic dashboard
              wireframe.
            </p>
          </div>

          <div className="topbar-actions">
            <input aria-label="Search" placeholder="Search anything..." />
            <button type="button" className="secondary">Export</button>
            <button type="button" className="primary">Create report</button>
          </div>
        </header>

        <section className="metrics-grid" id="overview">
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <p>{metric.label}</p>
              <div className="metric-row">
                <h2>{metric.value}</h2>
                <span className={`badge ${metric.tone}`}>{metric.change}</span>
              </div>
              <div className="sparkline" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel chart-panel" id="analytics">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Traffic</p>
                <h3>Weekly engagement</h3>
              </div>
              <span className="pill">Last 7 days</span>
            </div>

            <div className="chart-area" aria-label="Mock chart">
              <div className="chart-bars">
                <span style={{ height: '42%' }}></span>
                <span style={{ height: '58%' }}></span>
                <span style={{ height: '51%' }}></span>
                <span style={{ height: '74%' }}></span>
                <span style={{ height: '66%' }}></span>
                <span style={{ height: '88%' }}></span>
                <span style={{ height: '79%' }}></span>
              </div>
              <div className="chart-labels">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </article>

          <article className="panel task-panel" id="projects">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Tasks</p>
                <h3>Current sprint</h3>
              </div>
              <span className="pill muted">3 open</span>
            </div>

            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-item" key={task.title}>
                  <div className="check"></div>
                  <div>
                    <strong>{task.title}</strong>
                    <p>{task.owner} • {task.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel feed-panel" id="team">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Activity</p>
                <h3>Live feed</h3>
              </div>
            </div>

            <ul className="feed-list">
              {activity.map((item) => (
                <li key={item}>
                  <span className="feed-dot"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="panel settings-panel" id="settings">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Settings</p>
                <h3>Quick controls</h3>
              </div>
            </div>

            <div className="settings-stack">
              <label className="setting-row">
                <span>Email digests</span>
                <input type="checkbox" defaultChecked />
              </label>
              <label className="setting-row">
                <span>Dark mode</span>
                <input type="checkbox" defaultChecked />
              </label>
              <label className="setting-row">
                <span>Auto-assign leads</span>
                <input type="checkbox" />
              </label>
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
