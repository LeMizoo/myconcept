import 'dotenv/config';
import express from 'express';
import sequelize from './db/sequelize.js';
import userRouter from './routes/userRouter.js';
import EventRouter from './routes/EventRouter.js';
import ClientRouter from './routes/clientRouter.js';
import ChaiseRouter from './routes/chaiseRouter.js';
import googleRouter from './controllers/midlleware/auth.js';
const port = process.env.PORT || 5000;
const app = express();

// CORS Headers (permet aux clients d'accéder à l'API)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CLIENT_URL);
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-Requested-With, Content-Type, Authorization'
  );
  next();
});

// Middleware pour analyser le corps des requêtes en JSON
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/user', userRouter);
app.use('/', googleRouter);
app.use('/client', ClientRouter);
app.use('/chaises', ChaiseRouter);
app.use('/events', EventRouter); // Route pour gérer les événements

// Route par défaut (Message de bienvenue)
app.use('/', (req, res) => res.json({ message: 'Welcome to our APA' }));

// Route pour gérer les erreurs 404
app.use((req, res) => 
  res.status(404).json({ success: false, message: 'Not Found' })
);

// Lancer le serveur
const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(port, () => console.log(`Server is listening on port : ${port}`));
  } catch (error) {
    console.error('Error connecting to PostgreSQL:', error);
    process.exitCode = 1;
  }
};

startServer();
