import express from "express";
import { 
  getAllEvents, 
  getEventById, 
  createEvent, 
  updateEvent, 
  deleteEvent 
} from "../controllers/eventController.js";

const router = express.Router();

// Listar todos os eventos
router.get("/", getAllEvents);

// Buscar evento por ID
router.get("/:id", getEventById);

// Criar evento
router.post("/", createEvent);

// Atualizar evento
router.put("/:id", updateEvent);

// Deletar evento
router.delete("/:id", deleteEvent);

export default router;