import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import eventRoutes from './src/application/routes/events.js';
import registrationRoutes from './src/application/routes/registrations.js';
import userRoutes from './src/application/routes/users.js';
import { connectToMongoDatabase } from './src/infrastructure/persistence/mongo/database.js';

/* CONFIGURATIONS */
dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }));
app.use(morgan('common'));
app.use(bodyParser.json({ limit: '30mb', extended: true }));
app.use(bodyParser.urlencoded({ limit: '30mb', extended: true }));
app.use(cors({ origin: true, credentials: true }));

/* ROUTES */
app.use('/users', userRoutes);
app.use('/events', eventRoutes);
app.use('/registrations', registrationRoutes);
app.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(
    {
      openapi: '3.1.0',
      info: {
        title: 'RSVP Backend API',
        description: 'Incoming description...',
      },
      host: 'localhost:9000',
    },
    {
      swaggerOptions: {
        url: '/swagger.json',
      },
    },
  ),
);
app.get('*', (req, res, next) => {
  res.status(200).send('Welcome to RSVP Backend !');
});

/* MONGOOSE SETUP */
connectToMongoDatabase();
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server Port: ${PORT}`);
});
