export type EventType = "click" | "page_view" | "api_call";

export interface Event {
  id: number;
  type: EventType;
  timestamp: Date;
  page: string;
}
