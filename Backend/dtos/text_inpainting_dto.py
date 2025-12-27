from enums import UserRole


class TextInpaintingDTO:
    def __init__(self, id=None,
                 user_id=None,
                 initial_image=None,
                 initial_image_prompt=None,
                 kept_object_mask=None,
                 replaceable_background_mask=None,
                 prompt=None,
                 strength=None,
                 result_image1=None,
                 result_image2=None,
                 created_at = None,
                 text_inpainting_model=None):
        self.id = id
        self.user_id = user_id
        self.initial_image = initial_image
        self.initial_image_prompt = initial_image_prompt
        self.kept_object_mask = kept_object_mask
        self.replaceable_background_mask = replaceable_background_mask
        self.prompt = prompt
        self.strength = strength
        self.result_image1 = result_image1
        self.result_image2 = result_image2
        self.text_inpainting_model = text_inpainting_model
        self.created_at = created_at

    @staticmethod
    def from_json(json_data):
        return TextInpaintingDTO(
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
            text_inpainting_model=json_data.get('text_inpainting_model'),
            created_at=json_data.get('created_at'),
        )

    def to_json(self):
        json_data = {
            'id': self.id,
            'user_id': self.user_id,
            'initial_image': self.initial_image,
            'initial_image_prompt': self.initial_image_prompt,
            'kept_object_mask': self.kept_object_mask,
            'replaceable_background_mask': self.replaceable_background_mask,
            'prompt': self.prompt,
            'strength': self.strength,
            'result_image1': self.result_image1,
            'result_image2': self.result_image2,
            'created_at': self.created_at,
            'text_inpainting_model': self.text_inpainting_model.value if self.text_inpainting_model is not None else None
        }
        return json_data

    def decode_images(self):
        if self.initial_image and isinstance(self.initial_image, bytes):
            self.initial_image = self.initial_image.decode('utf-8')

        if self.kept_object_mask and isinstance(self.kept_object_mask, bytes):
            self.kept_object_mask = self.kept_object_mask.decode('utf-8')

        if self.replaceable_background_mask and isinstance(self.replaceable_background_mask, bytes):
            self.replaceable_background_mask = self.replaceable_background_mask.decode('utf-8')

        if self.result_image1 and isinstance(self.result_image1, bytes):
            self.result_image1 = self.result_image1.decode('utf-8')

        if self.result_image2 and isinstance(self.result_image2, bytes):
            self.result_image2 = self.result_image2.decode('utf-8')

        return self
