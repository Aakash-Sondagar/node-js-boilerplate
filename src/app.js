const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { status } = require("http-status");
const morgan = require('morgan');
const config = require('./config/config');
const { errorConverter, errorHandler } = require('./middlewares/error');
const AppError = require('./utils/AppError');
const routes = require('./routes/v1');

const app = express();

// 1. Logger Middleware (Morgan)
if (config.env !== 'test') {
  app.use(morgan('dev'));
}

// 2. Security Middleware (Helmet)
// Helps secure your app by setting various HTTP headers
app.use(helmet());

// 3. CORS Middleware
// Enable Cross-Origin Resource Sharing (allows frontend to talk to backend)
app.use(cors());
// app.options('*', cors());

// 4. Body Parser Middleware
// parse json request body
app.use(express.json());
// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// 5. API Routes
app.use('/v1', routes);

// --- ROUTE ---
app.get('/', (req, res) => {
  res.send('Boilerplate is working! 🚀');
});

// 6. 404 Handler
// If a request comes here, it means it didn't match any route above
app.use((req, res, next) => {
  next(new AppError(status.NOT_FOUND, 'Not found'));
});

// 7. Global Error Handler
// Convert standard errors to AppError, then send response
app.use(errorConverter);
app.use(errorHandler);

module.exports = app;