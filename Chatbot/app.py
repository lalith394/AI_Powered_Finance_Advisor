from flask import Flask, render_template, request, jsonify
from flask_cors import CORS  # Import CORS
import google.generativeai as genai

# Configure Google Gemini API
genai.configure(api_key="AIzaSyDuknUNO99IZGipl03-Uzp64KtfLxpXoms")

app = Flask(__name__)

# Enable CORS for your Next.js app
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

def get_gemini_response(user_input):
    generation_config = {
        "temperature": 1,
        "top_p": 0.95,
        "top_k": 40,
        "max_output_tokens": 8192,
        "response_mime_type": "text/plain",
    }

    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        generation_config=generation_config,
    )

    chat_session = model.start_chat(
        history=[
            {"role": "user", "parts": ["Hey\n"]},
            {"role": "model", "parts": ["Hey there! How can I help you today?\n"]},
        ]
    )
    response = chat_session.send_message(user_input)
    return response.text

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json.get("message", "")
    if not user_input:
        return jsonify({"error": "No input provided"}), 400
    
    response = get_gemini_response(user_input)
    return jsonify({"response": response})

if __name__ == "__main__":
    app.run(debug=True)
