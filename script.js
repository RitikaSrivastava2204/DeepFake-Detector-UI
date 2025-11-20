// --- Configuration & State ---
const state = {
    current: 'upload', // upload, processing, results
    layers: {
        heatmap: false,
        box: false
    }
};

const elements = {
    uploadState: document.getElementById('state-upload'),
    processingState: document.getElementById('state-processing'),
    resultsState: document.getElementById('state-results'),
    processBar: document.getElementById('process-bar'),
    processStatus: document.getElementById('process-status'),
    consoleLogs: document.getElementById('console-logs'),
    timelineBars: document.getElementById('timeline-bars')
};

// --- Workflow Functions ---

function triggerUpload() {
    state.current = 'processing';
    
    // Transition UI
    elements.uploadState.classList.add('opacity-0', 'pointer-events-none');
    elements.processingState.classList.remove('opacity-0', 'pointer-events-none');
    
    runSimulation();
}

function runSimulation() {
    let progress = 0;
    const logs = [
        "Extracting frames at 30fps...",
        "Preprocessing: Face alignment & cropping...",
        "Running EfficientNet-B7 inference...",
        "Detecting spatial inconsistencies...",
        "Analyzing pixel noise distribution (PRNU)...",
        "Checking compression artifacts...",
        "Calculating confidence score...",
        "Generating Grad-CAM heatmaps...",
        "Finalizing forensic report..."
    ];

    const interval = setInterval(() => {
        progress += Math.random() * 3;
        if (progress > 100) progress = 100;

        // Update Bar
        elements.processBar.style.width = `${progress}%`;
        
        // Update Text Logic
        if (Math.random() > 0.7 && logs.length > 0) {
            const log = logs.shift();
            elements.processStatus.innerText = log;
            const p = document.createElement('div');
            p.className = "text-cyan-400/80";
            p.innerText = `> ${log}`;
            elements.consoleLogs.appendChild(p);
            elements.consoleLogs.scrollTop = elements.consoleLogs.scrollHeight;
        }

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(showResults, 800);
        }
    }, 100);
}

function showResults() {
    state.current = 'results';
    elements.processingState.classList.add('opacity-0', 'pointer-events-none');
    elements.resultsState.classList.remove('opacity-0', 'pointer-events-none');
    elements.resultsState.classList.add('pointer-events-auto');
    
    // Initialize Charts after UI is visible
    setTimeout(() => {
        initRadarChart();
        initFrameAnalysis();
        generateTimelineBars();
        
        // Auto turn on detection box for effect
        toggleLayer('box');
    }, 100);
}

function resetApp() {
    location.reload();
}

// --- UI Helpers ---

function toggleLayer(layerName) {
    const el = document.getElementById(`layer-${layerName}`);
    const btn = document.querySelector(`button[onclick="toggleLayer('${layerName}')"]`);
    
    if (state.layers[layerName]) {
        // Turn Off
        el.classList.add('opacity-0');
        el.classList.remove('opacity-100');
        state.layers[layerName] = false;
        btn.classList.remove('bg-cyan-600', 'text-white', 'border-cyan-500');
        btn.classList.add('bg-slate-800', 'text-slate-300', 'border-slate-700');
    } else {
        // Turn On
        el.classList.remove('opacity-0');
        el.classList.add('opacity-100');
        state.layers[layerName] = true;
        btn.classList.remove('bg-slate-800', 'text-slate-300', 'border-slate-700');
        btn.classList.add('bg-cyan-600', 'text-white', 'border-cyan-500');
    }
}

function generateTimelineBars() {
    const container = elements.timelineBars;
    container.innerHTML = '';
    for(let i=0; i<60; i++) {
        const div = document.createElement('div');
        const height = Math.floor(Math.random() * 100);
        let color = 'bg-slate-600';
        
        // Make a specific section red (the fake part)
        if (i > 20 && i < 35) {
            color = 'bg-red-500 shadow-[0_0_5px_red]';
        }

        div.className = `flex-1 rounded-t-sm ${color}`;
        div.style.height = `${height}%`;
        container.appendChild(div);
    }
}

// --- Chart.js Initializations ---

function initRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Face Warping', 'Lighting', 'Texture Artifacts', 'Blinking', 'Noise Analysis', 'Head Pose'],
            datasets: [{
                label: 'Anomaly Score',
                data: [95, 60, 88, 92, 45, 70],
                fill: true,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: 'rgba(239, 68, 68, 1)',
                pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(255, 99, 132)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#94a3b8', font: { size: 10 } },
                    ticks: { display: false, backdropColor: 'transparent' }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function initFrameAnalysis() {
    const ctx = document.getElementById('frameAnalysis').getContext('2d');
    
    // Generate fake waveform data
    const dataPoints = [];
    for(let i=0; i<100; i++) {
        dataPoints.push(Math.random() * 100);
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Array(100).fill(''),
            datasets: [{
                data: dataPoints,
                backgroundColor: (context) => {
                    const index = context.dataIndex;
                    // Highlight the middle section as "fake"
                    return (index > 30 && index < 45) ? '#ef4444' : '#475569';
                },
                barPercentage: 0.5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: { display: false }
            },
            animation: { duration: 0 }
        }
    });
}