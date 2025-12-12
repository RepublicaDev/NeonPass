import Event from "../models/event.js";

// Lista todos os eventos
export async function getAllEvents(req, res) {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Obtém evento por ID
export async function getEventById(req, res) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Evento não encontrado" });

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Cria um evento
export async function createEvent(req, res) {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Atualiza um evento
export async function updateEvent(req, res) {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    if (!event) return res.status(404).json({ error: "Evento não encontrado" });

    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Deleta um evento
export async function deleteEvent(req, res) {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) return res.status(404).json({ error: "Evento não encontrado" });

    res.json({ message: "Evento removido com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}