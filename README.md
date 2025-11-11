# Sentiment Analysis — front-end + backend

This workspace contains a simple front-end (`index.html`) that highlights one of three emoji based on sentiment, and a small Flask backend (`app.py`) that uses the `cardiffnlp/twitter-roberta-base-sentiment` model to compute sentiment.

Quick setup

1. Create and activate a virtual environment (recommended):

   Windows (PowerShell):

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

2. Install dependencies:

   ```powershell
   pip install -r requirements.txt
   ```

3. Start the Flask backend (first run will download the model and may take a few minutes):

   ```powershell
   python app.py
   ```

4. Serve or open the front-end:

   - Recommended: serve static files from the workspace root to avoid cross-origin/file origin issues:

     ```powershell
     # From the workspace folder
     python -m http.server 8000
     # then open http://127.0.0.1:8000/index.html in your browser
     ```

   - Or open `index.html` directly in the browser (may work, but some browsers block fetch from file:// origins).

5. Type some text in the page and click Analyze. The site will call `http://127.0.0.1:5000/predict` and highlight one of three emojis (positive / neutral / negative).

Notes

- If the backend is not running, the front-end falls back to a simple local word-list rule-based detector.
- The model is the same family you used in the notebook. If you prefer to use a precomputed saved model or a different pipeline, update `app.py` accordingly.
