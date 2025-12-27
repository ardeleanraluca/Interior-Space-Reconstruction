from dtos.user_dto import UserDTO
from mappings import UserSchema
from repositories.user_repository import UserRepository
from services.password_encoder import encode_password, verify_password


class UserService:
    @staticmethod
    def register_user(user_dto: UserDTO):
        existing_user = UserRepository.find_by_email(user_dto.email)
        if existing_user:
            raise ValueError("User with this email already exists.")
        user_model = UserSchema().map_dto_to_user(user_dto)
        user_model.password = encode_password(user_dto.password)
        user = UserRepository.create_user(user_model)
        return user

    @staticmethod
    def login(user_dto: UserDTO):
        existing_user = UserRepository.find_by_email(user_dto.email)
        if not existing_user:
            raise ValueError("User with this email does not exist.")
        if verify_password(user_dto.password, existing_user.password):
            return UserSchema.map_user_to_dto(existing_user)
        else:
            raise ValueError("The password is incorrect.")
