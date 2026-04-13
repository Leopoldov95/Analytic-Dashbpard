import { Request, Response } from "express";
import { Event, EventType } from "../types/events";
import { createEvent, fetchEvents } from "../services/event";

interface formData {
  page: string;
  type: EventType;
}

// handle the creation of a event
export const postEvent = async (req: Request, res: Response) => {
  try {
    // get form date
    const { page, type }: formData = req.body;

    // ensure form data exists

    if (!page || !type) {
      throw new Error("Missing page or type");
    }

    // add form data to DB
    const event = createEvent(type, page);

    // return new event
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error });
  }
};

// handle the GET of request

export const getEvents = (req: Request, res: Response) => {
  const events = fetchEvents();
  res.json(events);
};
