from dtos.text_inpainting_dto import TextInpaintingDTO
from enums import UserRole


class ImageInpaintingDTO(TextInpaintingDTO):
    def __init__(self,
                 id=None,
                 user_id=None,
                 initial_image=None,
                 initial_image_prompt=None,
                 source_image=None,
                 removed_background_mask=None,
                 removed_object_mask=None,
                 kept_object_mask=None,
                 replaceable_background_mask=None,
                 prompt=None,
                 strength=None,
                 extracted_object=None,
                 extracted_background=None,
                 created_at = None,
                 result_image1=None,
                 result_image2=None):
        super().__init__(id=id,
                         created_at=created_at,
                         user_id=user_id,
                         initial_image=initial_image,
                         kept_object_mask=kept_object_mask,
                         replaceable_background_mask=replaceable_background_mask,
                         prompt=prompt,
                         initial_image_prompt=initial_image_prompt,
                         strength=strength,
                         result_image1=result_image1,
                         result_image2=result_image2)
        self.source_image = source_image
        self.removed_background_mask = removed_background_mask
        self.removed_object_mask = removed_object_mask
        self.extracted_object = extracted_object
        self.extracted_background = extracted_background

    @staticmethod
    def from_json(json_data):
        return ImageInpaintingDTO(
            id=json_data.get('id'),
            user_id=json_data.get('user_id'),
            initial_image=json_data.get('initial_image'),
            initial_image_prompt=json_data.get('initial_image_prompt'),
            kept_object_mask=json_data.get('kept_object_mask'),
            replaceable_background_mask=json_data.get('replaceable_background_mask'),
            prompt=json_data.get('prompt'),
            strength=json_data.get('strength'),
            result_image1=json_data.get('result_image1'),
            result_image2=json_data.get('result_image2'),
            source_image=json_data.get('source_image'),
            extracted_object=json_data.get('extracted_object'),
            extracted_background=json_data.get('extracted_background'),
            removed_object_mask=json_data.get('removed_object_mask'),
            removed_background_mask=json_data.get('removed_background_mask'),
            created_at=json_data.get('created_at'),
        )

    def to_json(self):
        json_data = super().to_json()
        json_data.update({
            'source_image': self.source_image,
            'removed_object_mask': self.removed_object_mask,
            'removed_background_mask': self.removed_background_mask,
            'extracted_background': self.extracted_background,
            'extracted_object': self.extracted_object
        })

        return json_data

    def decode_images(self):
        super().decode_images()
        if self.source_image and isinstance(self.source_image, bytes):
            self.source_image = self.source_image.decode('utf-8')

        if self.removed_object_mask and isinstance(self.removed_object_mask, bytes):
            self.removed_object_mask = self.removed_object_mask.decode('utf-8')

        if self.removed_background_mask and isinstance(self.removed_background_mask, bytes):
            self.removed_background_mask = self.removed_background_mask.decode('utf-8')

        if self.extracted_object and isinstance(self.extracted_object, bytes):
            self.extracted_object = self.extracted_object.decode('utf-8')

        if self.extracted_background and isinstance(self.extracted_background, bytes):
            self.extracted_background = self.extracted_background.decode('utf-8')

        return self
