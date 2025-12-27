from enums import UserRole


class UserDTO:
    def __init__(self, id, name, email, password, role):
        self.id = id
        self.name = name
        self.email = email
        self.password = password
        self.role = role

    @staticmethod
    def from_json(json_data):
        return UserDTO(
            id=json_data.get('id'),
            name=json_data.get('name'),
            email=json_data.get('email'),
            password=json_data.get('password'),
            role=UserRole(json_data.get('role')) if json_data.get('role') is not None else None
        )

    def to_json(self):
        json_data = {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'password': self.password,
            'role': self.role.value if self.role is not None else None
        }
        return json_data
