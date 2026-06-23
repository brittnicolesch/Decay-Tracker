// Simulated Data
const signals = [
    {
        id: 1,
        type: 'infrastructure',
        tag: 'Infrastructure Sabotage',
        title: 'Cascade of Scrap Yard Fires in Ohio',
        desc: 'Three major secondary auto parts yards destroyed in 48 hours. Independent mechanics report severe parts shortage, forcing reliance on OEM replacements.',
        time: '12 mins ago',
        location: 'Ohio, USA',
        blame: 'Private Equity Consolidation'
    },
    {
        id: 2,
        type: 'financial',
        tag: 'Financial Extraction',
        title: 'Midwest Farmland Tax Spike',
        desc: 'Property taxes arbitrarily raised by 40% in key agricultural counties, forcing generational farmers to sell to corporate Ag-monopolies.',
        time: '1 hr ago',
        location: 'Iowa, USA',
        blame: 'Corporate Ag / Local Gov'
    },
    {
        id: 3,
        type: 'political',
        tag: 'Parallel State',
        title: 'Dialog Network Leak Confirmed',
        desc: 'OSINT researchers confirm attendees of the 2026 off-the-record gathering included top regulators and tech monopolists.',
        time: '3 hrs ago',
        location: 'Global',
        blame: 'Thiel / Hoffman'
    },
    {
        id: 4,
        type: 'infrastructure',
        tag: 'Infrastructure Sabotage',
        title: 'Slaughterhouse Fire Creates Bottleneck',
        desc: 'Major independent meat processor burns down. Importers step in to fill the gap using the "Packed in USA" loophole.',
        time: '5 hrs ago',
        location: 'Texas, USA',
        blame: 'Meatpacking Monopoly'
    }
];

// DOM Elements
const feedContainer = document.getElementById('signalFeed');
const submitTipBtn = document.getElementById('submitTipBtn');
const tipModal = document.getElementById('tipModal');
const closeTipModal = document.getElementById('closeTipModal');
const tipForm = document.getElementById('tipForm');

const resilienceBtn = document.getElementById('resilienceBtn');
const resilienceModal = document.getElementById('resilienceModal');
const closeResilienceModal = document.getElementById('closeResilienceModal');
const resilienceForm = document.getElementById('resilienceForm');

// Tug of War logic
let resiliencePercent = 35;
let decayPercent = 65;
const resilienceFill = document.getElementById('resilienceFill');
const decayFill = document.getElementById('decayFill');

function updateTugOfWar() {
    resilienceFill.style.width = `${resiliencePercent}%`;
    resilienceFill.innerText = `${resiliencePercent.toFixed(1)}%`;
    decayFill.style.width = `${decayPercent}%`;
    decayFill.innerText = `${decayPercent.toFixed(1)}%`;
}

// Initialize Feed
function renderFeed() {
    feedContainer.innerHTML = '';
    signals.forEach(signal => {
        const card = document.createElement('div');
        card.className = 'signal-card';
        card.innerHTML = `
            <div class="signal-header">
                <span class="signal-tag tag-${signal.type}">${signal.tag}</span>
                <span class="signal-time"><i class="fa-regular fa-clock"></i> ${signal.time}</span>
            </div>
            <h3 class="signal-title">${signal.title}</h3>
            <p class="signal-desc">${signal.desc}</p>
            <div style="margin-top: 10px; font-size: 0.8rem; color: #a4b0be;">
                <i class="fa-solid fa-location-dot"></i> ${signal.location} &nbsp;&nbsp;
                <i class="fa-solid fa-crosshairs" style="color: #ff4757;"></i> Blame: ${signal.blame}
            </div>
        `;
        feedContainer.appendChild(card);
    });
}

// Tip Modal Logic
submitTipBtn.addEventListener('click', () => { tipModal.classList.add('active'); });
closeTipModal.addEventListener('click', () => { tipModal.classList.remove('active'); });
tipModal.addEventListener('click', (e) => {
    if (e.target === tipModal) tipModal.classList.remove('active');
});

// Resilience Modal Logic
resilienceBtn.addEventListener('click', () => { resilienceModal.classList.add('active'); });
closeResilienceModal.addEventListener('click', () => { resilienceModal.classList.remove('active'); });
resilienceModal.addEventListener('click', (e) => {
    if (e.target === resilienceModal) resilienceModal.classList.remove('active');
});

// Decay Form Submission (Simulated)
tipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate updating the score (Decay increases)
    decayPercent = Math.min(95, decayPercent + 2.5);
    resiliencePercent = 100 - decayPercent;
    
    updateTugOfWar();
    
    // Animation effect
    decayFill.style.transform = 'scale(1.05)';
    setTimeout(() => { decayFill.style.transform = 'scale(1)'; }, 300);

    // Close Modal and reset
    tipModal.classList.remove('active');
    tipForm.reset();
    
    // Alert user
    setTimeout(() => {
        alert("Signal securely transmitted. Corporate Decay increased.");
    }, 500);
});

// Resilience Form Submission
resilienceForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate updating the score (Resilience increases)
    resiliencePercent = Math.min(95, resiliencePercent + 5.0);
    decayPercent = 100 - resiliencePercent;
    
    updateTugOfWar();
    
    // Animation effect
    resilienceFill.style.transform = 'scale(1.05)';
    setTimeout(() => { resilienceFill.style.transform = 'scale(1)'; }, 300);

    // Close Modal and reset
    resilienceModal.classList.remove('active');
    resilienceForm.reset();
    
    // Alert user
    setTimeout(() => {
        alert("Counter-measure registered! Localist Resilience increased.");
    }, 500);
});

// Initial Render
renderFeed();
