# Node.js API Boilerplate

A production-ready Node.js API boilerplate featuring a layered architecture, hybrid database support (SQL & NoSQL), robust validation, and security best practices.

## 🚀 Features

-   **Layered Architecture**: Separation of concerns (Routes -> Controllers -> Services -> Models).
-   **Hybrid Database Support**:
    -   **SQL**: Powered by **Sequelize** (PostgreSQL, MySQL, MariaDB, SQLite, MSSQL).
    -   **NoSQL**: Powered by **Mongoose** (MongoDB).
-   **Validation**: Request validation using **Joi**.
-   **Security**: Secured with **Helmet** and **CORS**.
-   **Error Handling**: Centralized error handling mechanism with support for both generic and database-specific errors.
-   **Logging**: Request logging with **Morgan**.
-   **Configuration**: Environment variable validation using **Joi**.
-   **Linting**: Code quality focused.

## 🛠️ Prerequisites

-   **Node.js**: >= 14.0.0
-   **npm**: >= 6.14.0

## 📦 Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

## ⚙️ Configuration

1.  Create a `.env` file in the root directory. You can use the example below:

    ```env
    # Environment (development, production, test)
    NODE_ENV=development
    PORT=3000

    # Database Selection (sql or nosql)
    DB_TYPE=sql

    # SQL Configuration (Required if DB_TYPE=sql)
    SQL_HOST=localhost
    SQL_PORT=3306
    SQL_USER=root
    SQL_PASSWORD=password
    SQL_DB_NAME=my_database
    SQL_DIALECT=mysql

    # NoSQL Configuration (Required if DB_TYPE=nosql)
    MONGODB_URL=mongodb://localhost:27017/my_database
    ```

## 🏃‍♂️ Usage

### Development

To start the server in development mode with hot-reloading (using `nodemon`):

```bash
npm run dev
```

### Production

To start the server in production mode:

```bash
npm start
```

## 📂 Project Structure

```
src/
├── config/         # Environment variables and configuration
├── controllers/    # Route controllers (request handling)
├── middlewares/    # Custom express middlewares (error, validate)
├── models/         # Data models (Sequelize/Mongoose)
├── routes/         # Route definitions
├── services/       # Business logic layer
├── utils/          # Utility classes and functions
├── validations/    # Joi validation schemas
└── app.js          # Express app setup
```

## 🔌 API Endpoints

### Users

Path: `/v1/users`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/` | Create a new user |
| `GET` | `/:userId` | Get a user by ID |
| `PATCH` | `/:userId` | Update a user |
| `DELETE` | `/:userId` | Delete a user |

## 🛡️ Error Handling

The app uses a centralized error handling mechanism. Errors are converted to a standardized JSON format:

```json
{
  "code": 400,
  "message": "Validation Error",
  "stack": "..." // Only in development
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
