class GenerateDTO:
    def __init__(self,
                 prompt=None,
                 strength=None,
                 negative_prompt=None,
                 number_of_images=None,
                 steps=None,
                 seed=None):
        self.prompt = prompt
        self.strength = strength
        self.negative_prompt = negative_prompt
        self.number_of_images = number_of_images
        self.steps = steps
        self.seed = seed

    @staticmethod
    def from_json(json_data):
        return GenerateDTO(
            prompt=json_data.get('prompt'),
            strength=json_data.get('strength'),
            negative_prompt=json_data.get('negative_prompt'),
            number_of_images=json_data.get('number_of_images'),
            steps=json_data.get('steps'),
            seed=json_data.get('seed', None),
        )

    def to_json(self):
        json_data = {
            'prompt': self.prompt,
            'strength': self.strength,
            'negative_prompt': self.negative_prompt,
            'number_of_images': self.number_of_images,
            'steps': self.steps,
            'seed': self.seed
        }
        return json_data
