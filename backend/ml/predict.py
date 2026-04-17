import pickle
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "backend", "ml", "model.pkl")

def load_model():
    with open(MODEL_PATH, "rb") as f:
        return pickle.load(f)

def predict_trend(keyword):
    try:
        model = load_model()

        # Predict next 10 values
        future = [[i] for i in range(100, 110)]
        predictions = model.predict(future)

        return {
            "keyword": keyword,
            "predictions": [
                {"step": i, "value": float(pred)}
                for i, pred in enumerate(predictions)
            ]
        }

    except Exception as e:
        return {"error": str(e)}