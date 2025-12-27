import base64
import io
import json

from PIL import Image, ImageOps

from dtos.image_inpainting_dto import ImageInpaintingDTO
from dtos.text_inpainting_dto import TextInpaintingDTO
from mappings import ImageInpaintingSchema
from repositories.image_Inpainting_repository import ImageInpaintingRepository


class ImageInpaintingService:
    @staticmethod
    def add_imageInpainting(formData, files):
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

        removed_object_mask = files['removed_object_mask']
        removed_image = Image.open(removed_object_mask)
        removed_background_mask = ImageOps.invert(removed_image.convert('RGB'))
        removed_buffer = io.BytesIO()
        removed_background_mask.save(removed_buffer, format="PNG")
        removed_buffer.seek(0)
        removed_background_mask = removed_buffer.read()

        json_data['removed_background_mask'] = base64.b64encode(removed_background_mask)
        removed_object_mask.seek(0)

        for key in files:
            file = files[key]
            json_data[key] = base64.b64encode(file.read())

        imageInpainting_model = ImageInpaintingSchema().map_dto_to_imageInpainting(
            ImageInpaintingDTO.from_json(json_data))
        return ImageInpaintingRepository.create_imageInpainting(imageInpainting_model)

    @staticmethod
    def get_initial_image_and_results():
        imageInpainting_models = ImageInpaintingRepository.get_initial_image_and_results()
        imageInpainting_dtos = [
            TextInpaintingDTO(id=imageInpaintingInfo[0],
                              initial_image=imageInpaintingInfo[1],
                              result_image1=imageInpaintingInfo[2],
                              result_image2=imageInpaintingInfo[3],
                              created_at=imageInpaintingInfo[4]).decode_images() for
            imageInpaintingInfo in imageInpainting_models]
        return imageInpainting_dtos

    @staticmethod
    def get_imageInpainting_object_by_id(imageInpaintingId):
        textInpainting_model = ImageInpaintingRepository.find_by_id(imageInpaintingId)
        return ImageInpaintingSchema.map_imageInpainting_to_dto(textInpainting_model).decode_images()

    @staticmethod
    def get_initial_image_and_results_by_userId(userId):
        imageInpainting_models = ImageInpaintingRepository.get_initial_image_and_results_by_userId(userId)
        imageInpainting_dtos = [
            TextInpaintingDTO(id=imageInpaintingInfo[0],
                              initial_image=imageInpaintingInfo[1],
                              result_image1=imageInpaintingInfo[2],
                              result_image2=imageInpaintingInfo[3],
                              created_at=imageInpaintingInfo[4]).decode_images() for
            imageInpaintingInfo in imageInpainting_models]
        return imageInpainting_dtos
