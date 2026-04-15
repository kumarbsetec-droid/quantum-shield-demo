// Quantum Shield - Script

document.addEventListener('DOMContentLoaded', function() {
    const scanForm = document.getElementById('scan-form');
    const urlInput = document.getElementById('url-input');
    const scanButton = document.getElementById('scan-button');
    const resultsSection = document.getElementById('results-section');
    const loading = document.getElementById('loading');
    const resultsContent = document.getElementById('results-content');
    const exportButton = document.getElementById('export-json');
    const exportPdfButton = document.getElementById('export-pdf');
    const saveButton = document.getElementById('save-scan');
    const historyList = document.getElementById('history-list');
    const clearHistoryButton = document.getElementById('clear-history');
    const themeToggle = document.getElementById('theme-toggle');
    const leadSubmit = document.getElementById('lead-submit');
    const leadFeedback = document.getElementById('lead-feedback');

    const scanModal = document.getElementById('scan-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalScanning = document.getElementById('modal-scanning');
    const modalResults = document.getElementById('modal-results');
    const modalDetailed = document.getElementById('modal-detailed');
    const modalResultsContent = document.getElementById('modal-results-content');
    const modalDetailedContent = document.getElementById('modal-detailed-content');
    const detailedResultsBtn = document.getElementById('detailed-results-btn');
    const saveModalHistoryBtn = document.getElementById('save-modal-history-btn');
    const scanAgainBtn = document.getElementById('scan-again-btn');
    const modalProgressFill = document.getElementById('modal-progress-fill');
    const modalLoadingText = document.getElementById('modal-loading-text');

    let currentScanResults = null;

    // Load history and theme on page load
    loadScanHistory();
    loadTheme();
    initializeCharts();

    scanForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const url = urlInput.value.trim();

        if (!isValidUrl(url)) {
            alert('Please enter a valid URL starting with http:// or https://');
            return;
        }

        showModal();
        startScanInModal(url);
    });

    closeModal.addEventListener('click', hideModal);
    window.addEventListener('click', function(event) {
        if (event.target == scanModal) {
            hideModal();
        }
    });
    detailedResultsBtn.addEventListener('click', showDetailedResults);
    saveModalHistoryBtn.addEventListener('click', saveModalResultsToHistory);
    scanAgainBtn.addEventListener('click', scanAgain);

    function showModal() {
        scanModal.style.display = 'block';
        modalScanning.style.display = 'block';
        modalResults.style.display = 'none';
        modalDetailed.style.display = 'none';
    }

    function hideModal() {
        scanModal.style.display = 'none';
    }

    function showDetailedResults() {
        modalResults.style.display = 'none';
        modalDetailed.style.display = 'block';
        modalDetailedContent.innerHTML = generateDetailedResultsHTML(currentScanResults);
    }

    function scanAgain() {
        modalDetailed.style.display = 'none';
        modalScanning.style.display = 'block';
        startScanInModal(urlInput.value.trim());
    }

    function saveModalResultsToHistory() {
        if (!currentScanResults) {
            alert('No scan results to save');
            return;
        }

        const history = JSON.parse(localStorage.getItem('quantumShieldHistory') || '[]');
        history.unshift(currentScanResults);
        if (history.length > 10) {
            history.pop();
        }
        localStorage.setItem('quantumShieldHistory', JSON.stringify(history));
        loadScanHistory();
        hideModal();
        document.getElementById('history-section').scrollIntoView({ behavior: 'smooth' });
    }

    exportButton.addEventListener('click', exportResultsJSON);
    exportPdfButton.addEventListener('click', exportResultsPDF);
    saveButton.addEventListener('click', saveScanToHistory);
    clearHistoryButton.addEventListener('click', clearScanHistory);
    themeToggle.addEventListener('click', toggleTheme);
    leadSubmit.addEventListener('click', submitLeadForm);


    function isValidUrl(string) {
        try {
            const url = new URL(string);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (_) {
            return false;
        }
    }

    function startScanInModal(url) {
        modalProgressFill.style.width = '0%';
        modalLoadingText.textContent = 'Running PQC analysis...';
        scanButton.disabled = true;
        scanButton.textContent = 'Scanning...';

        // Simulate scan process
        setTimeout(() => {
            performBasicChecksInModal(url);
        }, 1000);
    }

    function performBasicChecksInModal(url) {
        const checks = [
            { name: 'PQC Algorithm Detection', status: 'checking' },
            { name: 'Quantum Resistance Assessment', status: 'checking' },
            { name: 'Key Exchange Security', status: 'checking' },
            { name: 'Digital Signature Validation', status: 'checking' },
            { name: 'Cryptographic Agility', status: 'checking' },
            { name: 'Future-Proofing Score', status: 'checking' },
            { name: 'Compliance Check', status: 'checking' }
        ];

        const deepScan = document.getElementById('deep-scan').checked;
        const quantumThreat = document.getElementById('quantum-threat').checked;

        const outcomes = {
            'PQC Algorithm Detection': [
                { status: 'pass', details: 'Detected Kyber and Dilithium support in simulated PQC stack.' },
                { status: 'warning', details: 'Detected legacy RSA/ECC layers alongside PQC candidate algorithms.' },
                { status: 'info', details: 'PQC algorithm detection is simulated; actual server-side analysis is required.' }
            ],
            'Quantum Resistance Assessment': [
                { status: 'pass', details: 'Simulated resistance score is strong for current PQC transition plans.' },
                { status: 'warning', details: 'Some components show partial quantum resistance; migration planning advised.' },
                { status: 'fail', details: 'Simulation indicates weak resistance for current cryptographic setup.' }
            ],
            'Key Exchange Security': [
                { status: 'pass', details: 'Simulated key exchange uses Kyber-style PQC KEM patterns.' },
                { status: 'warning', details: 'Hybrid key exchange detected; full PQC migration suggested.' },
                { status: 'info', details: 'Client-side scan cannot fully validate key exchange algorithms.' }
            ],
            'Digital Signature Validation': [
                { status: 'pass', details: 'Simulated signature suite matches Dilithium/Falcon best practices.' },
                { status: 'warning', details: 'Legacy signatures present; consider adding XMSS or SPHINCS+.' },
                { status: 'info', details: 'Signature verification is simulated for demo presentation.' }
            ],
            'Cryptographic Agility': [
                { status: 'pass', details: 'Simulated environment supports agile switching between PQC primitives.' },
                { status: 'warning', details: 'Some components lack full PQC agility; architecture review recommended.' },
                { status: 'fail', details: 'Current setup appears rigid; agile PQC migration is needed.' }
            ],
            'Future-Proofing Score': [
                { status: 'pass', details: 'Future-proofing simulation indicates strong PQC readiness.' },
                { status: 'warning', details: 'Partial future-proofing detected; more PQC migration planning advised.' },
                { status: 'fail', details: 'Simulation suggests current encryption is not future-proof.' }
            ],
            'Compliance Check': [
                { status: 'pass', details: 'Simulated compliance matches current NIST PQC guidelines.' },
                { status: 'warning', details: 'Some compliance gaps detected in PQC roadmap planning.' },
                { status: 'info', details: 'Compliance status is simulated and should be verified by an audit.' }
            ]
        };

        let completedChecks = 0;
        const totalChecks = checks.length;

        function updateProgress() {
            completedChecks++;
            const progressPercent = (completedChecks / totalChecks) * 100;
            modalProgressFill.style.width = progressPercent + '%';
            modalLoadingText.textContent = `Scanning... ${completedChecks}/${totalChecks} checks completed`;
            
            if (completedChecks === totalChecks) {
                showResultsInModal(url, checks);
            }
        }

        checks.forEach((check, index) => {
            const options = outcomes[check.name];
            const chance = Math.random();
            let selection = options[Math.floor(Math.random() * options.length)];

            if (deepScan && chance > 0.6) {
                selection = options[0];
            } else if (!deepScan && chance > 0.75) {
                selection = options[2];
            }

            if (quantumThreat && selection.status === 'pass' && Math.random() > 0.7) {
                selection = options[1];
            }

            const delay = 300 + index * 400;
            setTimeout(() => {
                checks[index].status = selection.status;
                checks[index].details = selection.details;
                updateProgress();
            }, delay);
        });
    }

    function showResultsInModal(url, checks) {
        modalScanning.style.display = 'none';
        modalResults.style.display = 'block';
        const score = calculateScore(checks);
        const riskLevel = getRiskLevel(score);
        currentScanResults = {
            url,
            timestamp: new Date().toISOString(),
            score,
            riskLevel,
            checks
        };
        modalResultsContent.innerHTML = generateSummaryResultsHTML(checks);
        scanButton.disabled = false;
        scanButton.textContent = 'Run PQC Audit';
    }

    function generateSummaryResultsHTML(checks) {
        const score = calculateScore(checks);
        const riskLevel = getRiskLevel(score);

        return `
            <div class="scan-summary">
                <h3>Scan Summary</h3>
                <div class="score">
                    <div class="score-circle ${riskLevel.toLowerCase()}">
                        <span class="score-number">${score}</span>
                        <span class="score-label">Security Score</span>
                    </div>
                    <div class="risk-level ${riskLevel.toLowerCase()}">${riskLevel} Risk</div>
                </div>
            </div>
        `;
    }

    function generateDetailedResultsHTML(results) {
        const { url, checks } = results;
        const score = calculateScore(checks);
        const riskLevel = getRiskLevel(score);

        return `
            <div class="scan-summary">
                <h3>Detailed Scan Results for ${url}</h3>
                <div class="score">
                    <div class="score-circle ${riskLevel.toLowerCase()}">
                        <span class="score-number">${score}</span>
                        <span class="score-label">Security Score</span>
                    </div>
                    <div class="risk-level ${riskLevel.toLowerCase()}">${riskLevel} Risk</div>
                </div>
            </div>

            <div class="check-results">
                <h4>Detailed Results:</h4>
                ${checks.map(check => `
                    <div class="check-item ${check.status}">
                        <div class="check-header">
                            <span class="check-name">${check.name}</span>
                            <span class="check-status">${getStatusIcon(check.status)} ${check.status.toUpperCase()}</span>
                        </div>
                        <div class="check-details">${check.details}</div>
                    </div>
                `).join('')}
            </div>

            <div class="recommendations">
                <h4>PQC Implementation Recommendations:</h4>
                <ul>
                    <li>Implement Kyber for key encapsulation (NIST Round 3 finalist)</li>
                    <li>Adopt Dilithium for digital signatures (NIST Round 3 finalist)</li>
                    <li>Plan migration from RSA/ECC to PQC algorithms</li>
                    <li>Ensure cryptographic agility for algorithm transitions</li>
                    <li>Monitor NIST PQC standardization progress</li>
                    <li>Conduct thorough testing before production deployment</li>
                    <li>Consider hybrid cryptography during transition period</li>
                </ul>
            </div>
        `;
    }

    function calculateScore(checks) {
        let score = 0;
        const pointsPerCheck = 100 / checks.length;
        
        checks.forEach(check => {
            if (check.status === 'pass') score += pointsPerCheck;
            else if (check.status === 'warning') score += pointsPerCheck * 0.5;
            else if (check.status === 'info') score += pointsPerCheck * 0.3;
            // fail gives 0
        });
        return Math.round(score);
    }

    function getRiskLevel(score) {
        if (score >= 80) return 'Low';
        if (score >= 60) return 'Medium';
        return 'High';
    }

    function getStatusIcon(status) {
        switch (status) {
            case 'pass': return '✅';
            case 'fail': return '❌';
            case 'warning': return '⚠️';
            case 'info': return 'ℹ️';
            default: return '❓';
        }
    }

    function exportResultsJSON() {
        if (!currentScanResults) {
            alert('No scan results to export');
            return;
        }

        const dataStr = JSON.stringify(currentScanResults, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `quantum-shield-scan-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    function exportResultsPDF() {
        if (!currentScanResults) {
            alert('No scan results to export');
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Title
        doc.setFontSize(20);
        doc.text('Quantum Shield Scan Report', 20, 30);

        // Summary
        doc.setFontSize(14);
        doc.text(`URL: ${currentScanResults.url}`, 20, 50);
        doc.text(`Date: ${new Date(currentScanResults.timestamp).toLocaleString()}`, 20, 60);
        doc.text(`Security Score: ${currentScanResults.score}/100 (${currentScanResults.riskLevel} Risk)`, 20, 70);

        // Checks
        doc.setFontSize(12);
        let y = 90;
        doc.text('Detailed Results:', 20, y);
        y += 10;

        currentScanResults.checks.forEach(check => {
            doc.text(`${check.name}: ${check.status.toUpperCase()}`, 20, y);
            y += 10;
            const lines = doc.splitTextToSize(check.details, 170);
            doc.text(lines, 30, y);
            y += lines.length * 5 + 5;
        });

        // Recommendations
        doc.addPage();
        doc.setFontSize(14);
        doc.text('Recommendations:', 20, 30);
        const recommendations = [
            'Ensure all traffic uses HTTPS',
            'Implement security headers (CSP, HSTS, X-Frame-Options, etc.)',
            'Regularly update software and dependencies',
            'Monitor response times and optimize performance',
            'Consider professional security audits for comprehensive analysis'
        ];
        y = 50;
        recommendations.forEach(rec => {
            doc.text(`• ${rec}`, 20, y);
            y += 10;
        });

        // Save
        const fileName = `quantum-shield-scan-${new Date().toISOString().split('T')[0]}.pdf`;
        doc.save(fileName);
    }

    function saveScanToHistory() {
        if (!currentScanResults) {
            alert('No scan results to save');
            return;
        }

        const history = JSON.parse(localStorage.getItem('quantumShieldHistory') || '[]');
        history.unshift(currentScanResults); // Add to beginning
        
        // Keep only last 10 scans
        if (history.length > 10) {
            history.pop();
        }
        
        localStorage.setItem('quantumShieldHistory', JSON.stringify(history));
        loadScanHistory();
        alert('Scan saved to history');
    }

    function loadScanHistory() {
        const history = JSON.parse(localStorage.getItem('quantumShieldHistory') || '[]');
        
        if (history.length === 0) {
            historyList.innerHTML = '<p>No scan history available</p>';
            return;
        }

        historyList.innerHTML = history.map(scan => `
            <div class="history-item">
                <h4>${scan.url}</h4>
                <p><strong>Score:</strong> <span class="score">${scan.score}/100</span> (${scan.riskLevel} Risk)</p>
                <p><strong>Date:</strong> ${new Date(scan.timestamp).toLocaleString()}</p>
                <p><strong>Checks:</strong> ${scan.checks.filter(c => c.status === 'pass').length}/${scan.checks.length} passed</p>
            </div>
        `).join('');
    }

    function clearScanHistory() {
        if (confirm('Are you sure you want to clear all scan history?')) {
            localStorage.removeItem('quantumShieldHistory');
            loadScanHistory();
        }
    }

    function loadTheme() {
        const theme = localStorage.getItem('quantumShieldTheme') || 'dark';
        document.body.classList.toggle('light-theme', theme === 'light');
        themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
    }

    function toggleTheme() {
        const isLight = document.body.classList.contains('light-theme');
        const newTheme = isLight ? 'dark' : 'light';
        document.body.classList.toggle('light-theme');
        localStorage.setItem('quantumShieldTheme', newTheme);
        themeToggle.textContent = newTheme === 'light' ? '☀️' : '🌙';
    }

    function submitLeadForm() {
        const email = document.getElementById('lead-email').value.trim();
        const company = document.getElementById('lead-company').value.trim();
        const usecase = document.getElementById('lead-usecase').value;

        if (!email) {
            leadFeedback.textContent = 'Please provide your email to request the demo report.';
            return;
        }

        leadFeedback.textContent = `Thanks! A demo report request has been sent for ${email}.`;
        if (company) {
            leadFeedback.textContent += ` Company: ${company}.`;
        }
        if (usecase) {
            leadFeedback.textContent += ` Use case: ${usecase}.`;
        }
        leadFeedback.style.color = '#b0f7ff';
    }

    function initializeCharts() {
        const ctx = document.getElementById('pqcChart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['KEM Algorithms', 'Digital Signatures', 'Hash Functions', 'Other'],
                datasets: [{
                    data: [40, 35, 15, 10],
                    backgroundColor: [
                        '#00d4ff',
                        '#090979',
                        '#ff6b6b',
                        '#4ecdc4'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'var(--text-color)',
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }
});