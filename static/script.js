async function analyzeSentiment() {
    const text = document.getElementById("userInput").value;
    const resultElem = document.getElementById("result");

    // Reset emojis
    ["negative", "neutral", "positive"].forEach(id => {
        document.getElementById(id).classList.remove("active");
    });

    if (!text.trim()) {
        resultElem.textContent = "Please enter some text.";
        return;
    }

    resultElem.textContent = "Analyzing...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text })
        });

        const data = await response.json();

        if (data.error) {
            resultElem.textContent = data.error;
            return;
        }

        const sentiment = data.sentiment;
        document.getElementById(sentiment).classList.add("active");

        resultElem.textContent = `Sentiment: ${sentiment.toUpperCase()}`;
    } catch (err) {
        resultElem.textContent = "Error analyzing sentiment.";
        console.error(err);
    }
}
