// Simulate real-time sensor data for demo purposes

class DataSimulator {
    constructor() {
        this.zones = [
            { id: 1, name: 'Zone A - Central', baseline: 45 },
            { id: 2, name: 'Zone B - East', baseline: 42 },
            { id: 3, name: 'Zone C - West', baseline: 48 },
            { id: 4, name: 'Zone D - North (Elevated)', baseline: 28 },
            { id: 5, name: 'Zone E - South', baseline: 44 },
            { id: 6, name: 'Zone F - Tail-End', baseline: 25 }
        ];
    }

    // Generate random pressure reading with realistic variation
    getPressure(baseline) {
        const variation = (Math.random() - 0.5) * 6;
        return Math.max(0, baseline + variation).toFixed(1);
    }

    // Get status based on pressure
    getStatus(pressure) {
        if (pressure < 30) return 'critical';
        if (pressure < 40) return 'warning';
        return 'normal';
    }

    // Get all zones with current data
    getZonesData() {
        return this.zones.map(zone => {
            const pressure = parseFloat(this.getPressure(zone.baseline));
            return {
                ...zone,
                pressure: pressure,
                flow: (pressure * 2.5 + Math.random() * 10).toFixed(1),
                status: this.getStatus(pressure)
            };
        });
    }

    // Get overall metrics
    getMetrics() {
        const zonesData = this.getZonesData();
        const avgPressure = zonesData.reduce((sum, z) => sum + z.pressure, 0) / zonesData.length;
        const totalFlow = zonesData.reduce((sum, z) => sum + parseFloat(z.flow), 0);
        const activeAlerts = zonesData.filter(z => z.status !== 'normal').length;
        
        return {
            avgPressure: avgPressure.toFixed(1),
            flowRate: totalFlow.toFixed(0),
            alerts: activeAlerts,
            nrw: (15 + Math.random() * 3).toFixed(1)
        };
    }

    // Generate random alert
    generateAlert() {
        const alerts = [
            { type: 'critical', message: 'Low pressure detected in Zone D', zone: 'Zone D' },
            { type: 'warning', message: 'Flow rate anomaly in Zone F', zone: 'Zone F' },
            { type: 'critical', message: 'Possible leak detected in Zone B', zone: 'Zone B' },
            { type: 'warning', message: 'Pump efficiency below threshold', zone: 'Control Center' }
        ];
        
        return alerts[Math.floor(Math.random() * alerts.length)];
    }
}