import { useState, useEffect } from "react";
import { EventList } from "@/components/EventList";
import { EventForm } from "@/components/EventForm";
import { Event, EventFormData } from "@/types/event";
import { loadEvents, saveEvents, generateId } from "@/utils/eventStorage";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  // Load events from localStorage on mount
  useEffect(() => {
    const savedEvents = loadEvents();
    setEvents(savedEvents);
  }, []);

  // Save events to localStorage whenever events change
  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const handleCreateEvent = (data: EventFormData) => {
    const newEvent: Event = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setEvents(prev => [...prev, newEvent]);
    setShowForm(false);
    toast({
      title: "Event Created",
      description: `"${data.title}" has been successfully created.`,
    });
  };

  const handleUpdateEvent = (data: EventFormData) => {
    if (!editingEvent) return;

    const updatedEvent: Event = {
      ...editingEvent,
      ...data,
      updatedAt: new Date(),
    };

    setEvents(prev => prev.map(event => 
      event.id === editingEvent.id ? updatedEvent : event
    ));
    
    setEditingEvent(null);
    setShowForm(false);
    toast({
      title: "Event Updated",
      description: `"${data.title}" has been successfully updated.`,
    });
  };

  const handleDeleteEvent = (id: string) => {
    const eventToDelete = events.find(event => event.id === id);
    setEvents(prev => prev.filter(event => event.id !== id));
    
    if (eventToDelete) {
      toast({
        title: "Event Deleted",
        description: `"${eventToDelete.title}" has been deleted.`,
        variant: "destructive",
      });
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingEvent(null);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEvent(null);
  };

  const handleSubmitForm = (data: EventFormData) => {
    if (editingEvent) {
      handleUpdateEvent(data);
    } else {
      handleCreateEvent(data);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {showForm ? (
          <EventForm
            event={editingEvent || undefined}
            onSubmit={handleSubmitForm}
            onCancel={handleCancelForm}
            existingEvents={events}
          />
        ) : (
          <EventList
            events={events}
            onEdit={handleEditEvent}
            onDelete={handleDeleteEvent}
            onCreateNew={handleCreateNew}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
