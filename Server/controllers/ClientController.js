import tryCatch from './utils/tryCatch.js';
import { Client } from '../db/models.js';

export const createClient = tryCatch(async (req, res) => {
  const newClient = await Client.create(req.body);
  res.status(201).json({ success: true, result: newClient });
});

export const getClients = tryCatch(async (req, res) => {
  const clients = await Client.findAll({ order: [['_id', 'DESC']] });
  res.status(200).json({ success: true, result: clients });
});

export const deleteClient = tryCatch(async (req, res) => {
  const client = await Client.findByPk(req.params.clientId);
  if (!client) {
    return res.status(404).json({ success: false, message: 'Client non trouvé' });
  }

  await client.destroy();
  res.status(200).json({ success: true, result: { _id: client._id } });
});

export const updateClient = tryCatch(async (req, res) => {
  const client = await Client.findByPk(req.params.clientId);
  if (!client) {
    return res.status(404).json({ success: false, message: 'Client non trouvé' });
  }

  await client.update(req.body);
  res.status(200).json({ success: true, result: client });
});

export const getClientByChaise = tryCatch(async (req, res) => {
  const client = await Client.findOne({ where: { num_chaise: req.params.numChaise } });
  if (!client) {
    return res.status(404).json({ success: false, message: 'Client non trouvé' });
  }
  res.status(200).json({ success: true, result: client });
});

export const getClientsByEventId = tryCatch(async (req, res) => {
  const clients = await Client.findAll({ where: { eventId: req.params.eventId } });
  if (!clients.length) {
    return res.status(404).json({ success: false, message: 'Aucun client trouvé pour cet événement' });
  }
  res.status(200).json({ success: true, result: clients });
});

export const updatePayement = tryCatch(async (req, res) => {
  const { payement } = req.body;
  const client = await Client.findByPk(req.params.clientId);
  if (!client) {
    return res.status(404).json({ success: false, message: 'Client non trouvé' });
  }

  await client.update({ payement });
  res.status(200).json({ success: true, result: { _id: client._id } });
});
