import path from 'path';
import http from 'http';
import express from 'express';
import cors from 'cors';
import passport from 'passport';
import session from 'express-session';
import OpenApiValidator from 'express-openapi-validator';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import yaml from 'js-yaml';
import swaggerUi from 'swagger-ui-express';
import './passport-config.js';
import { WebSocketServer } from 'ws';
import { wsHandler } from './web-socket/wsHandler.js';

const serverPort = 3001;
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(session({
  secret: "shhhhh... it's a secret!",
  resave: false,
  saveUninitialized: false,
}));

app.use(passport.authenticate('session'));

// Swagger UI setup
const generatedOpenApiPath =
  path.join(import.meta.dirname, 'generated/api/openapi.yaml');

const openApiDocument = yaml.load(
  fs.readFileSync(generatedOpenApiPath, 'utf8')
);

app.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument)
);

app.use(
  OpenApiValidator.middleware({
    apiSpec: path.join(import.meta.dirname, 'generated/api/openapi.yaml'),

    operationHandlers: path.join(import.meta.dirname, 'generated'),

    validateRequests: false,

    validateSecurity: {
      handlers: {
        cookieAuth: (req) => {
          if (!req.isAuthenticated()) {
            throw {
              status: 401,
              message: 'Not authorized',
            };
          }
          return true;
        },
      },
    },
  })
);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.message,
    errors: err.errors,
  });
});

const wss = new WebSocketServer({ port: 5000 });
wss.on('connection', wsHandler);

http.createServer(app).listen(serverPort, () => {
  console.log(`Server listening on http://localhost:${serverPort}\nSwagger UI available at http://localhost:${serverPort}/docs`);
});