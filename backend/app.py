from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from extensions import db


def create_app():
    app = Flask(__name__)

    # Load configuration
    app.config.from_object(Config)

    # Enable CORS for the React frontend
    CORS(app)

    # Initialize database
    db.init_app(app)

    # Initialize JWT
    JWTManager(app)

    # Register routes
    from routes.auth import auth_bp
    from routes.interview import interview_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(interview_bp)

    # Home route
    @app.route("/")
    def home():
        return jsonify({
            "message": "AI Interview Preparation Platform API is running!"
        })

    # Health check
    @app.route("/api/health")
    def health():
        return jsonify({
            "status": "healthy"
        })

    return app


app = create_app()


if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(
        debug=True,
        port=5000
    )