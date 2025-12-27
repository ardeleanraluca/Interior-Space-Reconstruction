from dtos.text_inpainting_dto import TextInpaintingDTO


class ImageInpaintingDTO(TextInpaintingDTO):
    def __init__(self,
                 initial_image=None,
                 source_image=None,
                 removed_object_mask=None,
                 kept_object_mask=None,
                 prompt=None,
                 strength=None):
        super().__init__(initial_image=initial_image,
                         kept_object_mask=kept_object_mask,
                         prompt=prompt,
                         strength=strength)
        self.source_image = source_image
        self.removed_object_mask = removed_object_mask

    @staticmethod
    def from_json(json_data):
        return ImageInpaintingDTO(
            initial_image=json_data.get('initial_image'),
            kept_object_mask=json_data.get('kept_object_mask'),
            prompt=json_data.get('prompt'),
            strength=json_data.get('strength'),
            source_image=json_data.get('source_image'),
            removed_object_mask=json_data.get('removed_object_mask')
        )

    def to_json(self):
        json_data = super().to_json()
        json_data.update({
            'source_image': self.source_image,
            'removed_object_mask': self.removed_object_mask
        })

        return json_data
