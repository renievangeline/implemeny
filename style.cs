body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f4f4f4;
    color: #333;
}

header {
    background-color: #2e8b57;
    color: white;
    text-align: center;
    padding: 2em 0;
}

header h1 {
    margin: 0;
    font-size: 2.5em;
}

header p {
    margin: 0.5em 0;
}

main {
    padding: 2em;
    max-width: 1200px;
    margin: auto;
}

section {
    background-color: white;
    padding: 2em;
    margin-bottom: 2em;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.feature-container {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    gap: 20px;
}

.feature-box {
    background-color: #e6f2e6;
    padding: 1.5em;
    border-radius: 8px;
    flex: 1;
    min-width: 250px;
    text-align: center;
}

.pest-alert-section h2 {
    color: #d9534f;
}

.alerts-container {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.alert {
    background-color: #f2dede;
    color: #a94442;
    padding: 1em;
    border-radius: 5px;
    border: 1px solid #ebccd1;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.alert span.location {
    font-weight: bold;
}

footer {
    text-align: center;
    padding: 1em 0;
    background-color: #333;
    color: white;
}