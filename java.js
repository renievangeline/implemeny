// This is a simple script to simulate real-time pest alerts.
// In a real application, this data would come from a server.

document.addEventListener('DOMContentLoaded', () => {
    const alertsContainer = document.getElementById('pest-alerts');

    const pestData = [
        { type: 'Aphids', location: 'Field 3, Sector B', timestamp: '2025-09-21 09:30 AM' },
        { type: 'Caterpillars', location: 'Field 1, Sector A', timestamp: '2025-09-21 10:15 AM' },
        { type: 'Rust Fungus', location: 'Field 4, Sector C', timestamp: '2025-09-21 11:00 AM' }
    ];

    function createAlertElement(alert) {
        const alertDiv = document.createElement('div');
        alertDiv.classList.add('alert');
        alertDiv.innerHTML = `
            <div>
                <strong>Pest Detected:</strong> ${alert.type} 🐞
                <br>
                <strong>Location:</strong> <span class="location">${alert.location}</span>
            </div>
            <span>${alert.timestamp}</span>
        `;
        return alertDiv;
    }

    pestData.forEach(alert => {
        alertsContainer.appendChild(createAlertElement(alert));
    });

    // You could add a function here to fetch new data from a server and update the page
    // For example:
    // setInterval(() => {
    //     // fetch('your-api-endpoint')
    //     //     .then(response => response.json())
    //     //     .then(newAlerts => {
    //     //         newAlerts.forEach(alert => {
    //     //             alertsContainer.prepend(createAlertElement(alert));
    //     //         });
    //     //     });
    // }, 60000); // Check for new alerts every minute
});