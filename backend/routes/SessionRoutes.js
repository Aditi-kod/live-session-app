import express from "express";
import crypto from "crypto";
import LiveSession from "../models/LiveSession.js";

const router = express.Router();

// create session
router.post("/start-session", async (req, res) => {
    try {
        const uniqueId = crypto.randomUUID();
        const userurl = `http://localhost:5173/session/${uniqueId}`; // frontend route

        const session = await LiveSession.create({
            type: "admin",
            unique_id: uniqueId,
            userurl
        });

        res.json(session);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// get session by unique_id
router.get("/:unique_id", async (req, res) => {
    try {
        const session = await LiveSession.findOne({ unique_id: req.params.unique_id });
        if (!session) return res.status(404).json({ message: "Session not found" });
        res.json(session);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
