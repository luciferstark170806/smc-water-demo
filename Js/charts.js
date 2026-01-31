// Real-time pressure chart using Chart.js

class PressureChart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.maxDataPoints = 20;
        this.data = {
            labels: [],
            datasets: []
        };
        
        this.chart = new Chart(this.canvas, {
            type: 'line',
            data: this.data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 0
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 60,
                        title: {
                            display: true,
                            text: 'Pressure (PSI)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Time'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

    initializeZones(zones) {
        const colors = [
            'rgb(102, 126, 234)',
            'rgb(16, 185, 129)',
            'rgb(245, 158, 11)',
            'rgb(239, 68, 68)',
            'rgb(139, 92, 246)',
            'rgb(236, 72, 153)'
        ];

        this.data.datasets = zones.map((zone, index) => ({
            label: zone.name,
            data: [],
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length] + '20',
            tension: 0.4,
            fill: false
        }));
    }

    update(zonesData) {
        const time = new Date().toLocaleTimeString();
        
        // Add new time label
        if (this.data.labels.length >= this.maxDataPoints) {
            this.data.labels.shift();
        }
        this.data.labels.push(time);

        // Update each zone's data
        zonesData.forEach((zone, index) => {
            if (this.data.datasets[index].data.length >= this.maxDataPoints) {
                this.data.datasets[index].data.shift();
            }
            this.data.datasets[index].data.push(zone.pressure);
        });

        this.chart.update();
    }
}