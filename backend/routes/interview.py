from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

interview_bp = Blueprint(
    "interview",
    __name__,
    url_prefix="/api/interview"
)


QUESTION_BANK = {
    "Technical": {
        "Easy": [
            "What is an API and why is it useful?",
            "What is the difference between a list and a tuple in Python?",
            "What is Git and why is it used?",
            "What is object-oriented programming?",
            "What is the difference between SQL and NoSQL?"
        ],
        "Medium": [
            "Explain the difference between an array and a linked list.",
            "What is the time complexity of binary search?",
            "Explain the difference between a process and a thread.",
            "What is database normalization and why is it important?",
            "Explain how REST APIs work."
        ],
        "Hard": [
            "How would you design a scalable URL-shortening service?",
            "Explain database indexing and its performance trade-offs.",
            "How would you design a distributed caching system?",
            "Explain race conditions and how you would prevent them.",
            "How would you design a highly available web application?"
        ]
    },

    "Behavioral": {
        "Easy": [
            "Tell me about yourself.",
            "Why are you interested in this role?",
            "What are your greatest strengths?",
            "What motivates you?",
            "What are your career goals?"
        ],
        "Medium": [
            "Tell me about a challenging project you worked on.",
            "Describe a time when you solved a difficult problem.",
            "Tell me about a time you worked successfully in a team.",
            "How do you handle tight deadlines?",
            "Tell me about a mistake you made and what you learned."
        ],
        "Hard": [
            "Tell me about a major failure and how you recovered from it.",
            "Describe a situation where you disagreed with a teammate.",
            "Tell me about a time you had to make a difficult decision with limited information.",
            "Describe a time you received difficult feedback.",
            "Tell me about a situation where you had to take ownership of a problem."
        ]
    },

    "Mixed": {
        "Easy": [
            "Tell me about yourself and your technical background.",
            "What is Git and why is it useful?",
            "Why are you interested in this role?",
            "What is object-oriented programming?",
            "What are your greatest strengths?"
        ],
        "Medium": [
            "Tell me about a challenging technical project you worked on.",
            "What is the time complexity of binary search?",
            "How do you handle disagreements with teammates?",
            "Explain how REST APIs work.",
            "Describe a technical problem you solved."
        ],
        "Hard": [
            "Describe a difficult technical decision you made and explain your reasoning.",
            "How would you design a scalable application?",
            "Tell me about a technical failure and what you learned from it.",
            "How would you handle a disagreement about an important architectural decision?",
            "Explain how you would improve the reliability of a production system."
        ]
    }
}


@interview_bp.route("/start", methods=["POST"])
@jwt_required()
def start_interview():

    data = request.get_json() or {}

    role = data.get("role", "Software Engineer")
    difficulty = data.get("difficulty", "Medium")
    interview_type = data.get("type", "Mixed")
    question_count = data.get("questionCount", 5)

    try:
        question_count = int(question_count)
    except (TypeError, ValueError):
        return jsonify({
            "message": "questionCount must be a number"
        }), 400

    if question_count < 1 or question_count > 10:
        return jsonify({
            "message": "questionCount must be between 1 and 10"
        }), 400

    if difficulty not in ["Easy", "Medium", "Hard"]:
        return jsonify({
            "message": "Invalid difficulty"
        }), 400

    if interview_type not in ["Technical", "Behavioral", "Mixed"]:
        return jsonify({
            "message": "Invalid interview type"
        }), 400

    bank = QUESTION_BANK.get(
        interview_type,
        QUESTION_BANK["Mixed"]
    )

    questions = bank.get(
        difficulty,
        bank["Medium"]
    )

    questions = questions[:question_count]

    user_id = get_jwt_identity()

    return jsonify({
        "message": "Interview started successfully",
        "user_id": user_id,
        "interview": {
            "role": role,
            "difficulty": difficulty,
            "type": interview_type,
            "questionCount": len(questions),
            "questions": questions
        }
    }), 200