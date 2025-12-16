import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SALT_ROUNDS = 10;

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Todos os campos são obrigatórios." });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email já cadastrado." });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    const user = new User({ name, email, password: hashed });
    await user.save();

    // criar token JWT
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "change_me", { expiresIn: "7d" });

    // não retorne a senha
    const safeUser = { id: user._id, name: user.name, email: user.email };

    return res.status(201).json({ user: safeUser, token });
  } catch (err) {
    console.error("auth register error:", err);
    return res.status(500).json({ message: "Erro interno." });
  }
};
