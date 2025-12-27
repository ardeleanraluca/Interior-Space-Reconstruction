from flask import Flask
from flask_cors import CORS

from controllers.inpainting_controller import diffusion_blueprint

app = Flask(__name__)

CORS(app, supports_credentials=True, origins='http://localhost:4200')

app.register_blueprint(diffusion_blueprint)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
