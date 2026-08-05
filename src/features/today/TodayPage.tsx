import TodaySummaryCard from "./components/TodaySummaryCard";
import EventInputCard from "./components/EventInputCard";
import EventCard from "./components/EventCard";
import ReportButton from "../../components/ui/ReportButton";
import { useEvents } from "../../hooks/useEvents";

export default function TodayPage() {
  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    pinEvent,
  } = useEvents();

  return (
    <main className="min-h-screen bg-gray-100 p-5 pb-32">
      <TodaySummaryCard
        date="الجمعة 31 يوليو"
        income={2000}
        expenses={800}
        profit={1200}
        operations={3}
        projects={1}
      />

      <EventInputCard onSubmit={addEvent} />

      <div className="mt-6">
        {events
          .filter((event) => !event.deleted)
          .map((event) => (
            <EventCard
              key={event.id}
              message={event.message}
              time={event.time}
            />
          ))}
      </div>

      <ReportButton
        onClick={() => {
          console.log("Generate Report");
        }}
      />
    </main>
  );
}