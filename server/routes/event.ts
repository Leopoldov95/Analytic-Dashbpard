import express from "express";
import { getEvents, postEvent } from "../controllers/event";

const router = express.Router();

router.get("/", getEvents);
router.post("/", postEvent);

export default router;
