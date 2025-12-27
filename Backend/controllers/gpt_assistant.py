from flask import Blueprint, jsonify, request

from services.gpt_service import GPTService

gptAssistant_blueprint = Blueprint('gpt-assistant', __name__, url_prefix='/gpt-assistant')


@gptAssistant_blueprint.route('/', methods=['POST'])
def generate_gpt4_chat_response():
    message = request.json.get('message')
    try:
        response = GPTService.generate_gpt4_chat_response(message)
        return {'response': response}, 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@gptAssistant_blueprint.route('/new-conversation', methods=['POST'])
def new_conversation_gpt4_chat():
    try:
        GPTService.new_conversation()
        return {'response': 'success'}, 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500
