import { useState } from "react";
import { format, compareAsc, isPast } from "date-fns";
import { Search, Filter, Plus, Calendar, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EventCard } from "./EventCard";
import { Event } from "@/types/event";

interface EventListProps {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
}

export function EventList({ events, onEdit, onDelete, onCreateNew }: EventListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [showPastEvents, setShowPastEvents] = useState(true);

  const filteredAndSortedEvents = events
    .filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = filterCategory === "all" || event.category === filterCategory;
      
      const matchesPastFilter = showPastEvents || !isPast(event.date);
      
      return matchesSearch && matchesCategory && matchesPastFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return compareAsc(a.date, b.date);
        case "title":
          return a.title.localeCompare(b.title);
        case "venue":
          return a.venue.localeCompare(b.venue);
        default:
          return 0;
      }
    });

  const upcomingEvents = filteredAndSortedEvents.filter(event => !isPast(event.date));
  const pastEvents = filteredAndSortedEvents.filter(event => isPast(event.date));
  const totalEvents = events.length;
  const totalUpcoming = events.filter(event => !isPast(event.date)).length;
  const totalPast = events.filter(event => isPast(event.date)).length;

  const categories = Array.from(new Set(events.map(event => event.category).filter(Boolean)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Event Management</h1>
          <p className="text-muted-foreground">
            Manage your organization's events efficiently
          </p>
        </div>
        <Button onClick={onCreateNew} size="lg" className="gap-2">
          <Plus className="h-4 w-4" />
          Create Event
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card p-4 rounded-lg border">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Total Events</span>
          </div>
          <p className="text-2xl font-bold text-foreground mt-1">{totalEvents}</p>
        </div>
        <div className="bg-card p-4 rounded-lg border">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-success" />
            <span className="text-sm font-medium text-muted-foreground">Upcoming</span>
          </div>
          <p className="text-2xl font-bold text-success mt-1">{totalUpcoming}</p>
        </div>
        <div className="bg-card p-4 rounded-lg border">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-past-event" />
            <span className="text-sm font-medium text-muted-foreground">Past Events</span>
          </div>
          <p className="text-2xl font-bold text-past-event mt-1">{totalPast}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-lg border">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category || ""}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[150px]">
            <List className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Sort by Date</SelectItem>
            <SelectItem value="title">Sort by Title</SelectItem>
            <SelectItem value="venue">Sort by Venue</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant={showPastEvents ? "default" : "outline"}
          onClick={() => setShowPastEvents(!showPastEvents)}
          size="sm"
        >
          {showPastEvents ? "Hide Past" : "Show Past"}
        </Button>
      </div>

      {/* Events */}
      {filteredAndSortedEvents.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No events found</h3>
          <p className="text-muted-foreground mb-4">
            {events.length === 0 
              ? "Get started by creating your first event"
              : "Try adjusting your search or filter criteria"
            }
          </p>
          {events.length === 0 && (
            <Button onClick={onCreateNew} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Event
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Upcoming Events */}
          {upcomingEvents.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-foreground">Upcoming Events</h2>
                <Badge variant="secondary">{upcomingEvents.length}</Badge>
              </div>
              <div className="grid gap-4">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past Events */}
          {pastEvents.length > 0 && showPastEvents && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-foreground">Past Events</h2>
                <Badge variant="outline" className="bg-past-event/10 text-past-event border-past-event/20">
                  {pastEvents.length}
                </Badge>
              </div>
              <div className="grid gap-4">
                {pastEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}