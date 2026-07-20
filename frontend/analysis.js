/**
 * Smart Care AI Core - Analysis Logic
 * Simulates a high-end triage AI with conversational capabilities
 */

// State Management
let state = {
    step: 0,
    symptoms: [],
    riskScore: 0, // 0-100
    confidence: 10, // 0-100
    userName: '',
    chiefComplaint: '',
    duration: '',
    severity: '',
};

// DOM Elements
const chatHistory = document.getElementById('chat-history');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const riskCard = document.getElementById('risk-card');
const riskIndicator = document.getElementById('risk-indicator');
const riskScore = document.getElementById('risk-score');
const riskLabel = document.getElementById('risk-label');
const symptomCard = document.getElementById('symptom-list-card');
const symptomTags = document.getElementById('symptom-tags');
const aiStatus = document.querySelector('.ai-status-message');
const metricBars = document.querySelectorAll('.metric-bar');
const metricValues = document.querySelectorAll('.metric-value');

// Chat Flow Configuration
const FLOW = [
    {
        id: 'init',
        msg: "Hello. I am Smart Care AI. Please describe your main symptom.",
        type: 'question'
    },
    {
        id: 'duration',
        msg: "I understand. How long have you been experiencing this?",
        type: 'question'
    },
    {
        id: 'severity',
        msg: "On a scale of 1-10, how severe is the discomfort right now?",
        type: 'question'
    },
    {
        id: 'associated',
        msg: "Do you have any other symptoms like fever, dizziness, or nausea?",
        type: 'question'
    },
    {
        id: 'history',
        msg: "Do you have any existing medical conditions I should know about?",
        type: 'question'
    },
    {
        id: 'finalize',
        msg: "Analyzing biomarker patterns and clinical correlations...",
        type: 'analysis'
    }
];

// AI Logic & Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Input handling
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserPath();
    });
    sendBtn.addEventListener('click', handleUserPath);

    // Initial State visual sync
    updateMetrics(10, 'L1');
});

async function handleUserPath() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Add User Message
    addMessage('user', text);
    userInput.value = '';

    // 2. Process Input (NLP Simulation)
    processInput(text);

    // 3. AI Response
    showTyping();
    await wait(1500); // Simulate "Thinking"
    hideTyping();

    nextStep();
}

function processInput(text) {
    // Extract keywords (Mock NLP)
    const keywords = extractKeywords(text);

    if (keywords.length > 0) {
        state.symptoms = [...new Set([...state.symptoms, ...keywords])];
        updateSymptomVisuals();

        // Boost Metrics
        state.confidence = Math.min(state.confidence + 15, 95);
        state.riskScore = calculateRisk(state.symptoms);
        updateMetrics(state.confidence, `L${Math.floor(state.step / 2) + 1}`);
        updateRiskVisuals();
    }
}

function nextStep() {
    state.step++;

    if (state.step < FLOW.length) {
        // Normal Flow
        const currentStep = FLOW[state.step];

        if (currentStep.id === 'severity') {
            // Dynamic question injection could go here
        }

        if (currentStep.type === 'analysis') {
            performFinalAnalysis();
        } else {
            addMessage('system', currentStep.msg);
        }

    } else {
        // End of flow handled by performFinalAnalysis
    }
}

// Visual & helper functions
function addMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;

    let avatarHTML = sender === 'system' ? `<div class="avatar">AI</div>` : '';

    div.innerHTML = `
        ${avatarHTML}
        <div class="content">${text}</div>
    `;

    chatHistory.appendChild(div);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function showTyping() {
    typingIndicator.style.display = 'flex';
    aiStatus.textContent = "Processing input patterns...";
}

function hideTyping() {
    typingIndicator.style.display = 'none';
    aiStatus.textContent = "Awaiting input...";
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// NLP Simulation (Mock)
function extractKeywords(text) {
    const commonSymptoms = ['pain', 'fever', 'headache', 'dizziness', 'nausea', 'vomiting', 'cough', 'cold', 'rash', 'bleeding', 'swelling', 'fatigue', 'chest pain'];
    return commonSymptoms.filter(s => text.toLowerCase().includes(s));
}

function updateSymptomVisuals() {
    if (state.symptoms.length > 0) {
        symptomCard.classList.remove('hidden');
        symptomTags.innerHTML = state.symptoms.map(s => `<span class="symptom-tag">${s}</span>`).join('');
    }
}

function calculateRisk(symptoms) {
    // Simple mock logic
    let score = 20; // Base
    if (symptoms.includes('chest pain')) score += 50;
    if (symptoms.includes('bleeding')) score += 30;
    if (symptoms.includes('fever')) score += 10;
    if (symptoms.includes('headache')) score += 5;
    if (symptoms.includes('dizziness')) score += 15;

    return Math.min(score, 100);
}

function updateRiskVisuals() {
    riskCard.classList.remove('hidden');
    let angle = -90 + (state.riskScore / 100) * 180; // Map 0-100 to -90 to 90 degrees
    riskIndicator.style.transform = `rotate(${angle}deg)`;
    riskScore.textContent = state.riskScore;

    if (state.riskScore < 30) {
        riskLabel.textContent = "Low Risk - Routine Care";
        riskLabel.style.color = "var(--neon-green)";
    } else if (state.riskScore < 70) {
        riskLabel.textContent = "Moderate Risk - Consult Physician";
        riskLabel.style.color = "var(--text-primary)"; // White/Yellow
    } else {
        riskLabel.textContent = "High Risk - Immediate Attention";
        riskLabel.style.color = "var(--neon-red)";
    }
}

function updateMetrics(conf, depth) {
    metricBars[0].style.width = `${conf}%`;
    metricValues[0].textContent = `${conf}%`;

    metricBars[1].style.width = `${Math.min(state.step * 20, 100)}%`;
    metricValues[1].textContent = depth;
}

// Final Analysis & Modal
async function performFinalAnalysis() {
    addMessage('system', "Analyzing biomarker patterns...");
    aiStatus.textContent = "FINALIZING DIAGNOSTIC REPORT...";

    // Simulate complex thinking
    await wait(2000);
    state.confidence = 98;
    updateMetrics(98, 'L5');

    addMessage('system', "Analysis complete. Generating clinical report.");

    // Show Modal after short delay
    setTimeout(() => {
        showReportModal();
    }, 1000);
}

function showReportModal() {
    const modal = document.getElementById('report-modal');
    const triageBadge = document.getElementById('final-triage-badge');
    const conditionsList = document.getElementById('conditions-list');
    const recommendationText = document.getElementById('recommendation-text');
    const specialistCard = document.getElementById('specialist-card');

    // Determine Triage
    let triageLevel = 'LOW';
    let badgeClass = 'badge-low';
    let specialist = 'General Physician';
    let conditions = [];

    if (state.riskScore > 70) {
        triageLevel = 'EMERGENCY';
        badgeClass = 'badge-high';
        specialist = 'Emergency Medicine';
        conditions = [
            { name: 'Acute Cardiac Event', prob: '85%' },
            { name: 'Severe Hypertension', prob: '60%' }
        ];
    } else if (state.symptoms.includes('headache')) {
        triageLevel = 'MODERATE';
        badgeClass = 'badge-moderate';
        specialist = 'Neurologist';
        conditions = [
            { name: 'Migraine Pathogenesis', prob: '92%' },
            { name: 'Tension Cephalalgia', prob: '45%' }
        ];
    } else {
        triageLevel = 'LOW';
        badgeClass = 'badge-low';
        specialist = 'General Physician';
        conditions = [
            { name: 'Viral Viral Gastroenteritis', prob: '78%' },
            { name: 'Common Cold', prob: '65%' }
        ];
    }

    // Update DOM
    triageBadge.textContent = triageLevel;
    triageBadge.className = `triage-badge ${badgeClass}`;

    conditionsList.innerHTML = conditions.map(c => `
        <li>
            <span>${c.name}</span>
            <span class="prob">${c.prob}</span>
        </li>
    `).join('');

    recommendationText.innerHTML = `<p>Based on the analysis, seeking consultation with a <strong>${specialist}</strong> is recommended. The risk profile is <strong>${triageLevel}</strong>.</p>`;

    specialistCard.innerHTML = `
        <div style="background:rgba(255,255,255,0.1); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center;">👨‍⚕️</div>
        <div>
            <div style="font-weight:700; color:white;">Dr. Recommended</div>
            <div style="font-size:0.8rem; color:var(--text-secondary);">${specialist}</div>
        </div>
    `;

    // Allow booking logic hook
    document.getElementById('book-token-btn').onclick = () => {
        alert("Redirecting to Token Booking System for " + specialist);
        // window.location.href = 'booking.html'; // In a real app
    };

    modal.classList.remove('hidden');
    // Force reflow
    void modal.offsetWidth;
    modal.classList.add('active');
}
