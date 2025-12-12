import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  quantity: { type: Number, required: true },
  totalPaid: { type: Number, required: true },
  purchaseDate: { type: Date, default: Date.now },
});

export default mongoose.model("Ticket", ticketSchema);