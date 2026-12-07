import { Router } from 'express';
import { createEvent, deleteEvent, getEvents, updateEvent } from '../controllers/EventController.js';

const EventRouter = Router();

// Route pour créer un événement (POST)
EventRouter.post('/', createEvent);

// Route pour récupérer tous les événements (GET)
EventRouter.get('/', getEvents);

EventRouter.delete('/:eventId', deleteEvent);
EventRouter.patch('/:eventId', updateEvent);

export default EventRouter;


