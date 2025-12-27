from models import TextInpainting, db


class TextInpaintingRepository:
    @staticmethod
    def create_textInpainting(textInpainting):
        db.session.add(textInpainting)
        db.session.commit()
        return textInpainting

    @staticmethod
    def find_by_id(id):
        return TextInpainting.query.filter_by(id=str(id)).first()

    @staticmethod
    def get_initial_image_and_results_by_userId(userId):
        return (TextInpainting.query.filter_by(user_id=str(userId))
                .with_entities(TextInpainting.id,
                               TextInpainting.initial_image,
                               TextInpainting.result_image1,
                               TextInpainting.result_image2,
                               TextInpainting.created_at)
                .order_by(TextInpainting.created_at.desc()).all())

    @staticmethod
    def get_initial_image_and_results():
        return (TextInpainting.query.with_entities(TextInpainting.id,
                                                   TextInpainting.initial_image,
                                                   TextInpainting.result_image1,
                                                   TextInpainting.result_image2,
                                                   TextInpainting.created_at)
                .order_by(TextInpainting.created_at.desc()).all())
