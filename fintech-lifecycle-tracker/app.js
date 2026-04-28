const STORAGE_KEY = 'fintech-lifecycle-tracker-demo';

const phases = [
  {
    id: 'discovery',
    name: 'Discovery',
    description: 'Market research, customer pain points, and business case validation.'
  },
  {
    id: 'planning',
    name: 'Planning',
    description: 'Scope definition, roadmap, funding, and stakeholder alignment.'
  },
  {
    id: 'build',
    name: 'Build',
    description: 'Engineering delivery, APIs, ledger logic, and infrastructure setup.'
  },
  {
    id: 'compliance',
    name: 'Compliance',
    description: 'KYC, AML, audit trails, privacy controls, and regulatory signoff.'
  },
  {
    id: 'uat',
    name: 'UAT',
    description: 'Pilot feedback, QA, performance testing, and defect closure.'
  },
  {
    id: 'launch',
    name: 'Launch',
    description: 'Release readiness, monitoring, incident handling, and post-launch improvements.'
  }
];

const seedChanges = [
  {
    id: crypto.randomUUID(),
    title: 'Shift from generic wallet to SME expense wallet',
    phase: 'Discovery',
    type: 'Scope',
    impact: 'High',
    owner: 'Product',
    status: 'Done',
    summary: 'Customer interviews showed better traction in small-business payments than retail wallets, so roadmap was narrowed to SME expense controls.',
    createdAt: '2026-04-01'
  },
  {
    id: crypto.randomUUID(),
    title: 'Add bank account verification provider',
    phase: 'Planning',
    type: 'Stakeholder',
    impact: 'Medium',
    owner: 'Partnerships',
    status: 'In Progress',
    summary: 'A new verification vendor was added after early due diligence raised concerns about onboarding drop-off and latency.',
    createdAt: '2026-04-05'
  },
  {
    id: crypto.randomUUID(),
    title: 'Replace monolith ledger module with event-based ledger service',
    phase: 'Build',
    type: 'Tech',
    impact: 'High',
    owner: 'Engineering',
    status: 'In Progress',
    summary: 'Transaction reconciliation needed better traceability for reversals and dispute handling, so the core ledger design changed.',
    createdAt: '2026-04-10'
  },
  {
    id: crypto.randomUUID(),
    title: 'Introduce AML screening before payouts',
    phase: 'Compliance',
    type: 'Compliance',
    impact: 'High',
    owner: 'Risk & Compliance',
    status: 'Blocked',
    summary: 'Regulatory review identified missing payout screening steps, requiring a policy update and vendor integration before release.',
    createdAt: '2026-04-14'
  },
  {
    id: crypto.randomUUID(),
    title: 'Expand UAT with failed-payment retry scenarios',
    phase: 'UAT',
    type: 'Risk',
    impact: 'Medium',
    owner: 'QA',
    status: 'Planned',
    summary: 'Pilot participants highlighted weak handling for duplicate retry attempts and timeout recovery, so extra test coverage was added.',
    createdAt: '2026-04-18'
  },
  {
    id: crypto.randomUUID(),
    title: 'Add post-launch fraud monitoring dashboard',
    phase: 'Launch',
    type: 'Release',
    impact: 'Low',
    owner: 'Operations',
    status: 'Planned',
    summary: 'To support the first 90 days after launch, the team added a live dashboard for suspicious transaction spikes and payout anomalies.',
    createdAt: '2026-04-20'
  }
];

const timelineEl = document.getElementById('timeline');
const changeLogEl = document.getElementById('changeLog');
const changeForm = document.getElementById('changeForm');
const phaseSelect = changeForm.elements.phase;
const phaseFilter = document.getElementById('phaseFilter');
const typeFilter = document.getElementById('typeFilter');
const totalChangesEl = document.getElementById('totalChanges');
const openRisksEl = document.getElementById('openRisks');
const currentPhaseEl = document.getElementById('currentPhase');
const resetBtn = document.getElementById('resetBtn');

let changes = loadChanges();

function loadChanges() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedChanges));
    return [...seedChanges];
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedChanges));
    return [...seedChanges];
  }
}

function saveChanges() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(changes));
}

function buildPhaseOptions() {
  phases.forEach((phase) => {
    const option = new Option(phase.name, phase.name);
    phaseSelect.add(option.cloneNode(true));
    phaseFilter.add(option);
  });
}

function renderTimeline() {
  const currentPhase = getCurrentPhase();
  currentPhaseEl.textContent = currentPhase;

  timelineEl.innerHTML = phases.map((phase) => {
    const count = changes.filter((item) => item.phase === phase.name).length;
    const blocked = changes.filter((item) => item.phase === phase.name && item.status === 'Blocked').length;
    const activeClass = phase.name === currentPhase ? 'active' : '';

    return `
      <article class="phase-card ${activeClass}">
        <h3>${phase.name}</h3>
        <p>${phase.description}</p>
        <div class="phase-meta">
          <span>${count} changes</span>
          <span>${blocked} blocked</span>
        </div>
      </article>
    `;
  }).join('');
}

function getCurrentPhase() {
  const order = phases.map((phase) => phase.name);
  const sorted = [...changes].sort((a, b) => order.indexOf(b.phase) - order.indexOf(a.phase));
  return sorted[0]?.phase || 'Discovery';
}

function renderStats() {
  totalChangesEl.textContent = String(changes.length);
  const openRisks = changes.filter((item) => item.status !== 'Done' && (item.type === 'Risk' || item.type === 'Compliance')).length;
  openRisksEl.textContent = String(openRisks);
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function statusClass(status) {
  return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
}

function renderChangeLog() {
  const selectedPhase = phaseFilter.value;
  const selectedType = typeFilter.value;

  const filtered = [...changes]
    .filter((item) => selectedPhase === 'All' || item.phase === selectedPhase)
    .filter((item) => selectedType === 'All' || item.type === selectedType)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (!filtered.length) {
    changeLogEl.innerHTML = '<div class="empty">No changes match this filter.</div>';
    return;
  }

  changeLogEl.innerHTML = filtered.map((item) => `
    <article class="log-item">
      <div class="log-top">
        <div>
          <h3>${item.title}</h3>
          <div class="badges">
            <span class="badge type">${item.phase}</span>
            <span class="badge type">${item.type}</span>
            <span class="badge impact ${item.impact}">${item.impact} impact</span>
            <span class="badge status ${statusClass(item.status)}">${item.status}</span>
          </div>
        </div>
        <small>${formatDate(item.createdAt)}</small>
      </div>
      <p>${item.summary}</p>
      <p><strong>Owner:</strong> ${item.owner}</p>
    </article>
  `).join('');
}

function renderAll() {
  renderTimeline();
  renderStats();
  renderChangeLog();
}

changeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(changeForm);
  const newChange = Object.fromEntries(formData.entries());

  changes.push({
    id: crypto.randomUUID(),
    ...newChange,
    createdAt: new Date().toISOString()
  });

  saveChanges();
  renderAll();
  changeForm.reset();
  changeForm.elements.impact.value = 'Medium';
  changeForm.elements.status.value = 'Planned';
});

phaseFilter.addEventListener('change', renderChangeLog);
typeFilter.addEventListener('change', renderChangeLog);
resetBtn.addEventListener('click', () => {
  changes = [...seedChanges];
  saveChanges();
  renderAll();
});

buildPhaseOptions();
renderAll();