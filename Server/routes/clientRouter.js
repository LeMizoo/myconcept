import { Router } from "express";
import { createClient, getClients, deleteClient, updateClient, getClientByChaise, getClientsByEventId, updatePayement } from "../controllers/ClientController.js";

const ClientRouter = Router();

ClientRouter.post('/', createClient);
ClientRouter.get('/', getClients);
ClientRouter.delete('/:clientId', deleteClient);
ClientRouter.patch('/:clientId', updateClient);
ClientRouter.get('/chaise/:numChaise', getClientByChaise);
ClientRouter.get('/event/:eventId', getClientsByEventId);
ClientRouter.patch('/updatePayement/:clientId', updatePayement);
export default ClientRouter;