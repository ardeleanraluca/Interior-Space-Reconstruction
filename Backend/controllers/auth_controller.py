import json
from datetime import datetime, timedelta

from flask import Blueprint, request, jsonify, Response, make_response

from dtos.user_dto import UserDTO
from services.auth_service import UserService

auth_blueprint = Blueprint('auth', __name__, url_prefix='/auth')


@auth_blueprint.route('/register', methods=['POST'])
def register_user():
    user_dto = UserDTO.from_json(request.json)
    try:
        user = UserService.register_user(user_dto)
        return jsonify({"message": "User registered successfully", "user_id": user.id}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@auth_blueprint.route('/login', methods=['POST'])
def login():
    user_dto = UserDTO.from_json(request.json)
    try:
        user = UserService.login(user_dto)
        if user:
            expires = datetime.utcnow() + timedelta(hours=24)
            expires_formatted = expires.strftime('%Y-%m-%dT%H:%M:%S.%f')[:-3] + 'Z'
            resp = make_response(jsonify({'message': 'Login successful', 'expires': expires_formatted}), 201)
            resp.set_cookie('app-auth', json.dumps(user.to_json()), max_age=86400)
            return resp, 201

    except ValueError as e:
        return jsonify({"error": str(e)}), 500
