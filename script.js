document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyzerForm');
    const resultSection = document.getElementById('resultSection');

    // Elements to update
    const riskBadge = document.getElementById('riskBadge');
    const utilizationValue = document.getElementById('utilizationValue');
    const progressBar = document.getElementById('progressBar');
    const aiExplanation = document.getElementById('aiExplanation');
    const recommendationList = document.getElementById('recommendationList');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Inputs
        const areaName = document.getElementById('areaName').value;
        const currentLoad = parseFloat(document.getElementById('currentLoad').value);
        const ratedCapacity = parseFloat(document.getElementById('ratedCapacity').value);
        const weather = document.getElementById('weather').value;
        const timeOfDay = document.getElementById('timeOfDay').value;

        // Basic Validation
        if (currentLoad < 0 || ratedCapacity <= 0) {
            alert("Please enter valid positive numbers for Load and Capacity.");
            return;
        }

        // 1. Calculate Core Utilization
        let utilization = (currentLoad / ratedCapacity) * 100;

        // 2. Determine Risk Logic
        // We calculate an "Effective Stress" to determine risk category, 
        // though we allow the displayed utilization to be the raw percentage (or capped at 100% for bar).

        let riskLevel = 'Safe'; // Safe, Warning, Critical

        // Adjust thresholds based on conditions
        let warningThreshold = 80;
        let criticalThreshold = 95; // Usually 100, but 95 allows safety margin

        // Weather impact: Heat de-rates lines or increases risk
        if (weather === 'Hot') {
            warningThreshold -= 5;
            criticalThreshold -= 5;
        } else if (weather === 'Extreme Heat') {
            warningThreshold -= 10;
            criticalThreshold -= 10;
        }

        // Time impact: Peak time allows less flexibility
        if (timeOfDay === 'Peak') {
            // Stricter limits during peak
            warningThreshold -= 2;
        } else if (timeOfDay === 'Off-Peak') {
            // Slightly more lenient perhaps? Or just keep standard.
            // Let's keep standard but acknowledge it in text.
        }

        // Determine Status
        if (utilization >= criticalThreshold) {
            riskLevel = 'Critical';
        } else if (utilization >= warningThreshold) {
            riskLevel = 'Warning';
        } else {
            riskLevel = 'Safe';
        }

        // 3. Update UI

        // Show Results
        resultSection.classList.remove('hidden');

        // Utilization Text
        utilizationValue.textContent = `${utilization.toFixed(1)}%`;

        // Progress Bar
        const displayWidth = Math.min(utilization, 100);
        progressBar.style.width = `${displayWidth}%`;

        // Colors & Badge
        resultSection.className = 'card result-section'; // Reset
        riskBadge.className = 'badge'; // Reset

        if (riskLevel === 'Safe') {
            riskBadge.classList.add('safe');
            riskBadge.textContent = 'Safe';
            progressBar.style.backgroundColor = 'var(--success)';
            resultSection.style.borderLeftColor = 'var(--success)';
        } else if (riskLevel === 'Warning') {
            riskBadge.classList.add('warning');
            riskBadge.textContent = 'Warning';
            progressBar.style.backgroundColor = 'var(--warning)';
            resultSection.style.borderLeftColor = 'var(--warning)';
        } else {
            riskBadge.classList.add('critical');
            riskBadge.textContent = 'Critical';
            progressBar.style.backgroundColor = 'var(--danger)';
            resultSection.style.borderLeftColor = 'var(--danger)';
        }

        // 4. AI Explanation Generation
        const explanations = {
            Safe: [
                `Grid stability in ${areaName} is good. Load is comfortably within capacity.`,
                `Operations are normal. Equipment is running efficiently under current conditions.`
            ],
            Warning: [
                `Caution advised for ${areaName}. Load is approaching capacity limits, especially considering the ${weather.toLowerCase()} conditions.`,
                `High utilization detected. Efficiency may drop, and line heating could increase.`
            ],
            Critical: [
                `URGENT: ${areaName} is overloaded or near failure point! ${weather} weather is exacerbating the risk.`,
                `Immediate attention required. System is operating beyond safe reliability margins.`
            ]
        };

        // Pick a random explanation or construct one
        let baseText = explanations[riskLevel][0];
        if (timeOfDay === 'Peak' && riskLevel !== 'Safe') {
            baseText += " Peak hours demand strict monitoring.";
        }
        aiExplanation.textContent = baseText;

        // 5. Practical Recommendations
        recommendationList.innerHTML = '';

        const recs = [];

        if (riskLevel === 'Safe') {
            recs.push("Continue routine monitoring.");
            recs.push("Schedule standard maintenance during off-peak hours.");
        } else if (riskLevel === 'Warning') {
            recs.push("Prepare backup generators or alternate feeds.");
            recs.push("Halt any non-essential maintenance work.");
            if (weather.includes('Heat')) recs.push("Monitor transformer temperatures closely.");
        } else if (riskLevel === 'Critical') {
            recs.push("Initiate load shedding protocols immediately if load increases.");
            recs.push("Alert field teams for potential outage support.");
            recs.push("Transfer load to adjacent feeders if possible.");
        }

        recs.forEach(rec => {
            const li = document.createElement('li');
            li.textContent = rec;
            recommendationList.appendChild(li);
        });

        // Smooth scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });
});
