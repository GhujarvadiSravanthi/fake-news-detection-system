from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(open("model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

MODEL_ACCURACY = 96.4   # example accuracy

@app.route("/")
def home():
    return "Fake News Detection API Running"

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json
    news = data["text"]

    # transform text
    transformed = vectorizer.transform([news])

    # prediction
    prediction = model.predict(transformed)[0]

    # decision score
    score = model.decision_function(transformed)[0]

    # convert to confidence
    confidence = abs(score) / (abs(score) + 1)

    result = "REAL NEWS" if prediction == 1 else "FAKE NEWS"

    return jsonify({
        "prediction": result,
        "confidence": round(confidence * 100, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)