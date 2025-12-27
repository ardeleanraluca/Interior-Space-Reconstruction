import base64
import io
import json

from PIL import Image, ImageOps

from dtos.text_inpainting_dto import TextInpaintingDTO
from mappings import TextInpaintingSchema
from repositories.text_Inpainting_repository import TextInpaintingRepository


class TextInpaintingService:
    @staticmethod
    def add_textInpainting(formData, files):
        json_data = json.loads(formData)

        kept_object_mask = files['kept_object_mask']
        image = Image.open(kept_object_mask)
        replaceable_background_mask = ImageOps.invert(image.convert('RGB'))
        buffer = io.BytesIO()
        replaceable_background_mask.save(buffer, format="PNG")
        buffer.seek(0)
        replaceable_background_mask = buffer.read()

        json_data['replaceable_background_mask'] = base64.b64encode(replaceable_background_mask)
        kept_object_mask.seek(0)

        for key in files:
            file = files[key]
            json_data[key] = base64.b64encode(file.read())

        textInpainting_model = TextInpaintingSchema().map_dto_to_textInpainting(TextInpaintingDTO.from_json(json_data))
        return TextInpaintingRepository.create_textInpainting(textInpainting_model)

    @staticmethod
    def get_initial_image_and_results():
        textInpainting_models = TextInpaintingRepository.get_initial_image_and_results()
        textInpainting_dtos = [
            TextInpaintingDTO(id=textInpaintingInfo[0],
                              initial_image=textInpaintingInfo[1],
                              result_image1=textInpaintingInfo[2],
                              result_image2=textInpaintingInfo[3],
                              created_at=textInpaintingInfo[4]).decode_images() for
            textInpaintingInfo in textInpainting_models]
        return textInpainting_dtos

    @staticmethod
    def get_textInpainting_object_by_id(textInpaintingId):
        textInpainting_model = TextInpaintingRepository.find_by_id(textInpaintingId)
        return TextInpaintingSchema.map_textInpainting_to_dto(textInpainting_model).decode_images()

    @staticmethod
    def get_initial_image_and_results_for_userId(userId):
        textInpainting_models = TextInpaintingRepository.get_initial_image_and_results_by_userId(userId)
        textInpainting_dtos = [
            TextInpaintingDTO(id=textInpaintingInfo[0],
                              initial_image=textInpaintingInfo[1],
                              result_image1=textInpaintingInfo[2],
                              result_image2=textInpaintingInfo[3],
                              created_at=textInpaintingInfo[4]).decode_images() for
            textInpaintingInfo in textInpainting_models]
        return textInpainting_dtos
