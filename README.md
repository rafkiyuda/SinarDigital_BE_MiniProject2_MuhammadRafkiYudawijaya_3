# Sinar Digital - Mini Project 2 (Backend)

Backend application for managing Authors and Books, built with Express.js and Prisma (PostgreSQL).

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma
- **Documentation**: Swagger UI
- **File Upload**: Multer

## Project Structure
```
├── prisma/             # Database schema and seeders
├── src/
│   ├── config/         # App configuration
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Custom middlewares (Upload, Validator)
│   ├── routes/         # API Routes
│   └── utils/          # Utilities
├── uploads/            # Static file storage
├── app.js              # Application entry point
└── swagger.yaml        # API Definition
```

## Setup & Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/rafkiyuda/SinarDigital_BE_MiniProject2_MuhammadRafkiYudawijaya_3.git
    cd SinarDigital_BE_MiniProject2_MuhammadRafkiYudawijaya_3
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Copy `.env.example` to `.env` and configure your database credentials.
    ```bash
    cp .env.example .env
    ```
    *Ensure you set `DATABASE_URL` (for connection pooling) and `DIRECT_URL` (for migrations).*

4.  **Database Migration**
    Run the migrations to create tables:
    ```bash
    npx prisma migrate dev --name init
    ```
    *Note: If you encounter network issues with the CLI, use the `manual_migration.sql` script in your database dashboard.*

5.  **Run the Server**
    ```bash
    node app.js
    ```
    The server will start at `http://localhost:3000` (or the port defined in .env).

## API Documentation
Swagger UI is available at:
`http://localhost:3000/api-docs`

## Endpoints

### Authors
- `GET /api/authors` - Get all authors
- `GET /api/authors/:id` - Get author by ID
- `POST /api/authors` - Create new author
- `PUT /api/authors/:id` - Update author
- `DELETE /api/authors/:id` - Delete author

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book (w/ image upload)
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
