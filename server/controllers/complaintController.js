import Complaint from "../models/Complaint.js";
import Notification from "../models/Notification.js";
import { io } from "../socket.js";

export const fileComplaint = async (req, res) => {
  try {
    const { title, description, category, location, emergency, images } = req.body;

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      images,
      citizen: req.user._id,
      assignedToStation: req.body.assignedToStation || "station-001",
      emergency: !!emergency
    });

    await Notification.create({
      title: "New complaint",
      body: `${title} - ${category}`
    });

    io.to(`station:${complaint.assignedToStation}`).emit("complaint:created", complaint);

    io.to(`user:${req.user._id}`).emit("complaint:ack", {
      complaintId: complaint._id
    });

    res.status(201).json({ complaint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizen: req.user._id }).sort({ createdAt: -1 });
    res.json({ complaints });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


