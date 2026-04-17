from flask import Blueprint, request, jsonify
from services.trend_service import (
    fetch_trend_data,
    fetch_region_data
)
from ml.predict import predict_trend

trend_bp = Blueprint("trend", __name__)

# 🔹 Trend over time
@trend_bp.route("/trend", methods=["GET"])
def get_trend():
    keyword = request.args.get("keyword")

    if not keyword:
        return jsonify({"error": "Keyword is required"}), 400

    data = fetch_trend_data(keyword)
    return jsonify(data)


# 🔹 Region data
@trend_bp.route("/region", methods=["GET"])
def get_region():
    keyword = request.args.get("keyword")

    if not keyword:
        return jsonify({"error": "Keyword is required"}), 400

    data = fetch_region_data(keyword)
    return jsonify(data)


# 🔹 Prediction API
@trend_bp.route("/predict", methods=["GET"])
def get_prediction():
    keyword = request.args.get("keyword")

    if not keyword:
        return jsonify({"error": "Keyword is required"}), 400

    prediction = predict_trend(keyword)
    return jsonify(prediction)