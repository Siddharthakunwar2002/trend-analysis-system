from flask import Flask
from flask_cors import CORS
from routes.trend_routes import trend_bp

app = Flask(__name__)
CORS(app)

# Register routes
app.register_blueprint(trend_bp, url_prefix="/api")

@app.route("/")
def home():
    return {"message": "Backend is running 🚀"}

if __name__ == "__main__":
    app.run(debug=True)