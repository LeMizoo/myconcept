import { Router } from "express";
import { createChaise, getChaises, deleteChaise, updateChaise, reserveChaise } from "../controllers/chaiseController.js";

const ChaiseRouter = Router();

ChaiseRouter.post('/', createChaise); // Créer une nouvelle chaise
ChaiseRouter.get('/', getChaises); // Obtenir toutes les chaises
ChaiseRouter.delete('/:chaiseId', deleteChaise); // Supprimer une chaise
ChaiseRouter.patch('/:chaiseId', updateChaise);
ChaiseRouter.post('/reserve', reserveChaise);

export default ChaiseRouter;
