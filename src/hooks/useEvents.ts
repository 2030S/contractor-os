import { useState } from "react";
import { v4 as uuid } from "uuid";
import type { Event } from "../models/Event";

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);

  function addEvent(message: string) {
    const newEvent: Event = {
      id: uuid(),
      message,
      time: new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      createdAt: new Date(),
      pinned: false,
      deleted: false,
    };

    setEvents((prev) => [newEvent, ...prev]);
  }

  function updateEvent(id: string, newMessage: string) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, message: newMessage }
          : event
      )
    );
  }

  function deleteEvent(id: string) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, deleted: true }
          : event
      )
    );
  }

  function pinEvent(id: string) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, pinned: !event.pinned }
          : event
      )
    );
  }

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    pinEvent,
  };
}