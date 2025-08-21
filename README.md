# Bookshelft REST API

A simple RESTful API for managing a bookshelf system, built with Node.js and Hapi.js. Provides endpoints to create, read, update, and delete book data. Designed as a learning project to practice back-end development fundamentals.

## Features
- CRUD operations for books
- User management
- Input validation with Joi
- Environment configuration with dotenv
- Admin endpoints
- ESLint integration

## Getting Started

### Prerequisites
- Node.js (v14+ recommended)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/MASabbe/bookshelft_rest_api.git
   cd Bookshelft_REST_API
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration
- Copy `.env.example` to `.env` and fill in the required environment variables.

### Running the App
```bash
npm start
```

### Testing
Run the Postman collection:
```bash
npm test
```

### Linting
```bash
npm run lint
npm run lint:fix
```

### API Documentation
- Postman collection: `Bookshelf API Test.postman_collection.json`
- Postman environment: `Bookshelf API Test.postman_environment.json`

## Project Structure
- `src/` - Source code (main: `src/index.js`)
- `public/` - Static files
- `test/` - Tests
- `logs/` - Log files

## Dependencies
- @hapi/hapi
- @hapi/boom
- dotenv
- joi
- nanoid
- qs

## Dev Dependencies
- eslint
- @eslint/js
- eslint-config-dicodingacademy
- globals

## Author
- Muhammad Abubakar Siddiq (<mas.abbe@gmail.com>)

## License
MIT

---

> Developed by Muhammad Abubakar Siddiq
