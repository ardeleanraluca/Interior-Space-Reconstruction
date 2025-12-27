from flask import Blueprint, request, jsonify

from dtos.generate_dto import GenerateDTO
from dtos.image_inpainting_dto import ImageInpaintingDTO
from dtos.text_inpainting_dto import TextInpaintingDTO
from services.inpainting_service import InpaintingService

diffusion_blueprint = Blueprint('diffusion', __name__, url_prefix='/diffusion')


@diffusion_blueprint.route('/imageInpaintBackground', methods=['POST'])
def imageInpaintBackground_request():
    imageInpaintingDTO = ImageInpaintingDTO.from_json(request.get_json())
    try:
        images = InpaintingService.photoInpaintBackground(imageInpaintingDTO)
        return jsonify({"images": images}), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@diffusion_blueprint.route('/textInpaintBackground', methods=['POST'])
def textInpaintBackground_request():
    textInpaintingDTO = TextInpaintingDTO.from_json(request.get_json())
    try:
        images = InpaintingService.textInpaintBackground(textInpaintingDTO)
        return jsonify({"images": images}), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500


@diffusion_blueprint.route('/generate', methods=['POST'])
def generateImages_request():
    generateDTO = GenerateDTO.from_json(request.get_json())
    try:
        images = InpaintingService.generateImages(generateDTO)
        return jsonify({"images": images}), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 500
