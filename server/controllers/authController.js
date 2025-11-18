import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

export const registerCitizen = async (req, res) => {
  try {
    const { name, phone, aadhaar, password } = req.body;

    const aadhaarHash = aadhaar ? await bcrypt.hash(aadhaar, 10) : null;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      role: "citizen",
      name,
      phone,
      aadhaarHash,
      passwordHash
    });

    res.json({ user, token: createToken(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const registerPolice = async (req, res) => {
  try {
    const { name, batchNo, password, stationId } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      role: "police",
      name,
      batchNo,
      passwordHash,
      stationId
    });

    res.json({ user, token: createToken(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    const query = role === "police" ? { batchNo: identifier } : { phone: identifier };
    const user = await User.findOne(query);

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    res.json({ user, token: createToken(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
