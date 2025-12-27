from flask import Blueprint, request, jsonify

from services.image_Inpainting_service import ImageInpaintingService

imageInpainting_blueprint = Blueprint('imageInpainting', __name__, url_prefix='/imageInpainting')


@imageInpainting_blueprint.route('/add', methods=['POST'])
def add_textInpainting():
    try:
        ImageInpaintingService.add_imageInpainting(dict(request.form)['data'], request.files)
        return jsonify({'message': "Saved successfully!"}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@imageInpainting_blueprint.route('/all-for-collection', methods=['GET'])
def get_all_textInpaintings_for_collection():
    try:
        imageInpaintings = ImageInpaintingService.get_initial_image_and_results()
        return jsonify([d.to_json() for d in imageInpaintings]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500

@imageInpainting_blueprint.route('/all-for-collection/<uuid:userId>', methods=['GET'])
def get_all_imageInpaintings_for_collection_by_userId(userId):
    try:
        imageInpaintings = ImageInpaintingService.get_initial_image_and_results_by_userId(userId)
        return jsonify([d.to_json() for d in imageInpaintings]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500

@imageInpainting_blueprint.route('/<uuid:imageInpaintingId>', methods=['GET'])
def get_imageInpainting_by_id(imageInpaintingId):
    try:
        imageInpainting_object = ImageInpaintingService.get_imageInpainting_object_by_id(imageInpaintingId)
        return jsonify(imageInpainting_object.to_json()), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500
