// goal is is to simply created an in-memory data structure, will use this for DB later on
import { Event, EventType } from "../types/events";
import { randomUUID } from "crypto";

// in memory data
const events: Event[] = [];

// POST - create an event
export const createEvent = (type: EventType, page: string) => {
  const newEvent: Event = {
    id: +randomUUID(),
    type,
    page,
    timestamp: new Date(),
  };

  events.push(newEvent);
  return newEvent;
};

// GET - get evens
export const fetchEvents = (): Event[] => events;
