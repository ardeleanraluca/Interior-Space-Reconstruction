from marshmallow_sqlalchemy import SQLAlchemyAutoSchema

from dtos.image_inpainting_dto import ImageInpaintingDTO
from dtos.user_dto import UserDTO
from dtos.text_inpainting_dto import TextInpaintingDTO
from models import User, ImageInpainting
from models import TextInpainting


class UserSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = User

    @staticmethod
    def map_user_to_dto(user):
        return UserDTO(
            id=user.id,
            name=user.name,
            email=user.email,
            password=user.password,
            role=user.role
        )

    @staticmethod
    def map_dto_to_user(dto):
        return User(
            id=dto.id,
            name=dto.name,
            email=dto.email,
            password=dto.password,
            role=dto.role
        )


class TextInpaintingSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = TextInpainting

    @staticmethod
    def map_textInpainting_to_dto(textInpainting):
        return TextInpaintingDTO(
            id=textInpainting.id,
            user_id=textInpainting.user_id,
            initial_image=textInpainting.initial_image,
            initial_image_prompt=textInpainting.initial_image_prompt,
            kept_object_mask=textInpainting.kept_object_mask,
            replaceable_background_mask=textInpainting.replaceable_background_mask,
            prompt=textInpainting.prompt,
            strength=textInpainting.strength,
            result_image1=textInpainting.result_image1,
            result_image2=textInpainting.result_image2,
            text_inpainting_model=textInpainting.text_inpainting_model,
            created_at=textInpainting.created_at
        )

    @staticmethod
    def map_dto_to_textInpainting(dto):
        return TextInpainting(
            id=dto.id,
            user_id=dto.user_id,
            initial_image=dto.initial_image,
            initial_image_prompt=dto.initial_image_prompt,
            kept_object_mask=dto.kept_object_mask,
            replaceable_background_mask=dto.replaceable_background_mask,
            prompt=dto.prompt,
            strength=dto.strength,
            result_image1=dto.result_image1,
            result_image2=dto.result_image2,
            text_inpainting_model=dto.text_inpainting_model,
            created_at=dto.created_at
        )


class ImageInpaintingSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = ImageInpainting

    @staticmethod
    def map_imageInpainting_to_dto(imageInpainting):
        return ImageInpaintingDTO(
            id=imageInpainting.id,
            user_id=imageInpainting.user_id,
            initial_image=imageInpainting.initial_image,
            initial_image_prompt=imageInpainting.initial_image_prompt,
            kept_object_mask=imageInpainting.kept_object_mask,
            replaceable_background_mask=imageInpainting.replaceable_background_mask,
            prompt=imageInpainting.prompt,
            strength=imageInpainting.strength,
            result_image1=imageInpainting.result_image1,
            result_image2=imageInpainting.result_image2,
            source_image=imageInpainting.source_image,
            extracted_background=imageInpainting.extracted_background,
            extracted_object=imageInpainting.extracted_object,
            removed_object_mask=imageInpainting.removed_object_mask,
            removed_background_mask=imageInpainting.removed_background_mask,
            created_at=imageInpainting.created_at
        )

    @staticmethod
    def map_dto_to_imageInpainting(dto):
        return ImageInpainting(
            id=dto.id,
            user_id=dto.user_id,
            initial_image=dto.initial_image,
            initial_image_prompt=dto.initial_image_prompt,
            kept_object_mask=dto.kept_object_mask,
            replaceable_background_mask=dto.replaceable_background_mask,
            prompt=dto.prompt,
            strength=dto.strength,
            result_image1=dto.result_image1,
            result_image2=dto.result_image2,
            source_image=dto.source_image,
            extracted_background=dto.extracted_background,
            extracted_object=dto.extracted_object,
            removed_object_mask=dto.removed_object_mask,
            removed_background_mask=dto.removed_background_mask,
            created_at=dto.created_at
        )
