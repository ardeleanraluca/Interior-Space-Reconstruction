DB_NAME = 'licenta'
DB_USER = 'postgres'
DB_PASSWORD = 'root'
DB_HOST = 'localhost'

SQLALCHEMY_DATABASE_URI = f'postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}'
