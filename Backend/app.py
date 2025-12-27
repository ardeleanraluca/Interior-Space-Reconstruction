import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
from flask import Flask
from flask_cors import CORS

from controllers.image_inpainting_controller import imageInpainting_blueprint
from controllers.text_inpainting_controller import textInpainting_blueprint
from controllers.gpt_assistant import gptAssistant_blueprint
from models import db

from config import DB_NAME, DB_USER, DB_PASSWORD, DB_HOST

from controllers.auth_controller import auth_blueprint


def create_database():
    con = psycopg2.connect(dbname='postgres', user=DB_USER, password=DB_PASSWORD, host=DB_HOST)
    con.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
    cur = con.cursor()

    cur.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{DB_NAME}'")
    exists = cur.fetchone()
    if not exists:
        cur.execute(f"CREATE DATABASE {DB_NAME}")

    cur.close()
    con.close()


create_database()

app = Flask(__name__)

CORS(app, supports_credentials=True, origins='http://localhost:4200')
app.config.from_pyfile('config.py')
db.init_app(app)

with app.app_context():
    try:
        db.create_all()
        db.session.commit()
    except Exception as e:
        print("Error creating tables:", e)

app.register_blueprint(auth_blueprint)
app.register_blueprint(textInpainting_blueprint)
app.register_blueprint(imageInpainting_blueprint)
app.register_blueprint(gptAssistant_blueprint)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
