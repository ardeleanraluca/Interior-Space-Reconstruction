from flask import Blueprint, request, jsonify

from services.text_Inpainting_service import TextInpaintingService

textInpainting_blueprint = Blueprint('textInpainting', __name__, url_prefix='/textInpainting')


@textInpainting_blueprint.route('/add', methods=['POST'])
def add_textInpainting():
    try:
        TextInpaintingService.add_textInpainting(dict(request.form)['data'], request.files)
        return jsonify({'message': "Saved successfully!"}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@textInpainting_blueprint.route('/all-for-collection', methods=['GET'])
def get_all_textInpaintings_for_collection():
    try:
        textInpaintings = TextInpaintingService.get_initial_image_and_results()
        return jsonify([d.to_json() for d in textInpaintings]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@textInpainting_blueprint.route('/all-for-collection/<uuid:userId>', methods=['GET'])
def get_all_textInpaintings_for_collection_by_userId(userId):
    try:
        textInpaintings = TextInpaintingService.get_initial_image_and_results_for_userId(userId)
        return jsonify([d.to_json() for d in textInpaintings]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@textInpainting_blueprint.route('/<uuid:imageInpaintingId>', methods=['GET'])
def get_textInpainting_by_id(imageInpaintingId):
    try:
        textInpainting_object = TextInpaintingService.get_textInpainting_object_by_id(imageInpaintingId)
        return textInpainting_object.to_json(), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500
