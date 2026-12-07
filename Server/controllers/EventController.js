import tryCatch from './utils/tryCatch.js';
import { Event } from '../db/models.js';

export const createEvent = tryCatch(async (req, res) => {
  const newEvent = await Event.create(req.body);
  res.status(201).json({ success: true, result: newEvent });
});

export const getEvents = tryCatch(async (req, res) => {
  const events = await Event.findAll({ order: [['_id', 'DESC']] });
  res.status(200).json({ success: true, result: events }); 
});

export const deleteEvent = tryCatch(async (req, res) => {
  const event = await Event.findByPk(req.params.eventId);
  if (!event) {
    return res.status(404).json({ success: false, message: 'Event non trouvé' });
  }

  await event.destroy();
  res.status(200).json({ success: true, result: { _id: event._id } });
});

export const updateEvent = tryCatch(async (req, res) => {
  const event = await Event.findByPk(req.params.eventId);
  if (!event) {
    return res.status(404).json({ success: false, message: 'Event non trouvé' });
  }

  await event.update(req.body);
  res.status(200).json({ success: true, result: event });
});

