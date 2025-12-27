from enum import Enum


class UserRole(Enum):
    USER = 0
    ADMIN = 1

class TextInpaintingModel(Enum):
    SDXL = 0
    SDv2 = 1
