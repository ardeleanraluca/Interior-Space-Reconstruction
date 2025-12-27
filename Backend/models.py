from datetime import datetime
import uuid
from flask_sqlalchemy import SQLAlchemy
from enums import UserRole, TextInpaintingModel

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(512), nullable=False)
    role = db.Column(db.Enum(UserRole), nullable=False)
    text_inpaintings = db.relationship('TextInpainting', backref='user', lazy=True)
    image_inpaintings = db.relationship('ImageInpainting', backref='user', lazy=True)


class TextInpainting(db.Model):
    __tablename__ = 'text_inpaintings'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)

    initial_image = db.Column(db.LargeBinary(100), nullable=False)
    initial_image_prompt = db.Column(db.String(512), nullable=True)
    kept_object_mask = db.Column(db.LargeBinary(100), nullable=False)
    replaceable_background_mask = db.Column(db.LargeBinary(100), nullable=False)
    prompt = db.Column(db.String(512), nullable=False)
    strength = db.Column(db.Float, nullable=False)
    text_inpainting_model = db.Column(db.Enum(TextInpaintingModel), nullable=False)
    result_image1 = db.Column(db.LargeBinary(100), nullable=False)
    result_image2 = db.Column(db.LargeBinary(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

class ImageInpainting(db.Model):
    __tablename__ = 'image_inpaintings'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)

    initial_image = db.Column(db.LargeBinary(100), nullable=False)
    initial_image_prompt = db.Column(db.String(512), nullable=True)
    kept_object_mask = db.Column(db.LargeBinary(100), nullable=False)
    replaceable_background_mask = db.Column(db.LargeBinary(100), nullable=False)
    source_image = db.Column(db.LargeBinary(100), nullable=False)
    removed_object_mask = db.Column(db.LargeBinary(100), nullable=False)
    removed_background_mask = db.Column(db.LargeBinary(100), nullable=False)
    extracted_object = db.Column(db.LargeBinary(100), nullable=False)
    extracted_background = db.Column(db.LargeBinary(100), nullable=False)
    prompt = db.Column(db.String(512), nullable=False)
    strength = db.Column(db.Float, nullable=False)
    result_image1 = db.Column(db.LargeBinary(100), nullable=False)
    result_image2 = db.Column(db.LargeBinary(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
