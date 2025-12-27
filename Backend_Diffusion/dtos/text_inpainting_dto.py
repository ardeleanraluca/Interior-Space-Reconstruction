class TextInpaintingDTO:
    def __init__(self,
                 initial_image=None,
                 kept_object_mask=None,
                 prompt=None,
                 strength=None,
                 text_inpainting_model=None):
        self.id = id
        self.initial_image = initial_image
        self.kept_object_mask = kept_object_mask
        self.prompt = prompt
        self.strength = strength
        self.text_inpainting_model = text_inpainting_model

    @staticmethod
    def from_json(json_data):
        return TextInpaintingDTO(
            initial_image=json_data.get('initial_image'),
            kept_object_mask=json_data.get('kept_object_mask'),
            prompt=json_data.get('prompt'),
            strength=json_data.get('strength'),
            text_inpainting_model=0 if json_data.get('text_inpainting_model') == "SDXL" else 1
        )

    def to_json(self):
        json_data = {
            'initial_image': self.initial_image,
            'kept_object_mask': self.kept_object_mask,
            'prompt': self.prompt,
            'strength': self.strength,
            'text_inpainting_model': self.text_inpainting_model.value if self.text_inpainting_model is not None else None
        }
        return json_data
