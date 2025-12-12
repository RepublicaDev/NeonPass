export const createTicket = async (req, res) => {
  try {
    const { eventId, name, email } = req.body;

    if (!eventId || !name || !email) {
      return res.status(400).json({ error: "Dados incompletos." });
    }

    const ticket = {
      id: Date.now(),
      eventId,
      name,
      email,
      createdAt: new Date()
    };

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar ticket." });
  }
};