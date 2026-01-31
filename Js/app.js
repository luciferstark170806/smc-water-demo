// Main application

class WaterManagementApp {
    constructor() {
        this.simulator = new DataSimulator();
        this.chart = null;
        this.updateInterval = 2000; // Update every 2 seconds
        this.alerts = [];
    }

    init() {
        // Initialize chart
        this.chart = new PressureChart('pressureChart');
        const zones = this.simulator.zones;
        this.chart.initializeZones(zones);

        // Initial update
        this.update();

        // Set up automatic updates
        setInterval(() => this.update(), this.updateInterval);
        
        // Generate random alerts
        setInterval(() => this.addAlert(), 8000);
    }

    update() {
        const zonesData = this.simulator.getZonesData();
        const metrics = this.simulator.getMetrics();

        // Update metrics
        this.updateMetrics(metrics);

        // Update zones
        this.updateZones(zonesData);

        // Update chart
        this.chart.update(zonesData);
    }

    updateMetrics(metrics) {
        document.getElementById('avg-pressure').textContent = metrics.avgPressure;
        document.getElementById('flow-rate').textContent = metrics.flowRate;
        document.getElementById('alerts').textContent = metrics.alerts;
        document.getElementById('nrw').textContent = metrics.nrw;
    }

    updateZones(zonesData) {
        const zoneGrid = document.getElementById('zone-grid');
        zoneGrid.innerHTML = '';

        zonesData.forEach(zone => {
            const zoneCard = document.createElement('div');
            zoneCard.className = `zone-card ${zone.status}`;
            zoneCard.innerHTML = `
                <div class="zone-header">
                    <div class="zone-name">${zone.name}</div>
                    <span class="zone-status status-${zone.status}">
                        ${zone.status.toUpperCase()}
                    </span>
                </div>
                <div class="zone-info">
                    <div>
                        <strong>${zone.pressure}</strong> PSI
                    </div>
                    <div>
                        <strong>${zone.flow}</strong> L/min
                    </div>
                </div>
            `;
            zoneGrid.appendChild(zoneCard);
        });
    }

    addAlert() {
        const alert = this.simulator.generateAlert();
        alert.time = new Date().toLocaleTimeString();
        
        this.alerts.unshift(alert);
        if (this.alerts.length > 5) {
            this.alerts.pop();
        }

        this.renderAlerts();
    }

    renderAlerts() {
        const alertList = document.getElementById('alert-list');
        alertList.innerHTML = '';

        if (this.alerts.length === 0) {
            alertList.innerHTML = '<p style="color: #999;">No recent alerts</p>';
            return;
        }

        this.alerts.forEach(alert => {
            const alertItem = document.createElement('div');
            alertItem.className = `alert-item ${alert.type}`;
            alertItem.innerHTML = `
                <div>
                    <strong>${alert.zone}:</strong> ${alert.message}
                </div>
                <div class="alert-time">${alert.time}</div>
            `;
            alertList.appendChild(alertItem);
        });
    }
}

// Initialize app when page loads
window.addEventListener('DOMContentLoaded', () => {
    const app = new WaterManagementApp();
    app.init();
});