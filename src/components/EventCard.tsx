import { format, isPast } from "date-fns";
import { Calendar, MapPin, User, Edit, Trash2, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
}

export function EventCard({ event, onEdit, onDelete }: EventCardProps) {
  const isEventPast = isPast(event.date);
  
  const getCategoryColor = (category?: string) => {
    switch (category) {
      case "conference": return "bg-blue-100 text-blue-800 border-blue-200";
      case "workshop": return "bg-green-100 text-green-800 border-green-200";
      case "meeting": return "bg-purple-100 text-purple-800 border-purple-200";
      case "seminar": return "bg-orange-100 text-orange-800 border-orange-200";
      case "networking": return "bg-pink-100 text-pink-800 border-pink-200";
      case "training": return "bg-indigo-100 text-indigo-800 border-indigo-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Card className={cn(
      "group hover:shadow-lg transition-all duration-200 border-l-4",
      isEventPast 
        ? "border-l-past-event bg-muted/30 opacity-75" 
        : "border-l-primary hover:border-l-accent"
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className={cn(
              "text-xl font-semibold leading-tight",
              isEventPast ? "text-past-event-foreground" : ""
            )}>
              {event.title}
            </CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span className={cn(isEventPast && "text-past-event-foreground")}>
                  {format(event.date, "MMM dd, yyyy")}
                </span>
                {isEventPast && (
                  <Badge variant="secondary" className="ml-2 text-xs bg-past-event text-past-event-foreground">
                    Past Event
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(event)}
              className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(event.id)}
              className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <CardDescription className="text-sm leading-relaxed">
          {event.description}
        </CardDescription>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className={cn(isEventPast ? "text-past-event-foreground" : "text-foreground")}>
              {event.venue}
            </span>
          </div>
          
          {event.organizer && (
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{event.organizer}</span>
            </div>
          )}
          
          {event.category && (
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <Badge variant="outline" className={getCategoryColor(event.category)}>
                {event.category}
              </Badge>
            </div>
          )}
        </div>
        
        <div className="text-xs text-muted-foreground pt-2 border-t">
          Created {format(event.createdAt, "MMM dd, yyyy")}
          {event.updatedAt.getTime() !== event.createdAt.getTime() && (
            <span> • Updated {format(event.updatedAt, "MMM dd, yyyy")}</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}