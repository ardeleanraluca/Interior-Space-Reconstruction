from models import db, ImageInpainting


class ImageInpaintingRepository:
    @staticmethod
    def create_imageInpainting(imageInpainting):
        db.session.add(imageInpainting)
        db.session.commit()
        return imageInpainting

    @staticmethod
    def find_by_id(id):
        return ImageInpainting.query.filter_by(id=str(id)).first()

    @staticmethod
    def get_initial_image_and_results_by_userId(userId):
        return (ImageInpainting.query.filter_by(user_id=str(userId))
                .with_entities(ImageInpainting.id,
                               ImageInpainting.initial_image,
                               ImageInpainting.result_image1,
                               ImageInpainting.result_image2,
                               ImageInpainting.created_at)
                .order_by(ImageInpainting.created_at.desc()).all())

    @staticmethod
    def get_initial_image_and_results():
        return ImageInpainting.query.with_entities(ImageInpainting.id,
                                                   ImageInpainting.initial_image,
                                                   ImageInpainting.result_image1,
                                                   ImageInpainting.result_image2,
                                                   ImageInpainting.created_at).order_by(
            ImageInpainting.created_at.desc()).all()
