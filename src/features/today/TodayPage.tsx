import TodaySummaryCard from "./components/TodaySummaryCard";
import EventInputCard from "./components/EventInputCard";

export default function TodayPage() {
  const handleNewEvent = (message: string) => {
    console.log(message);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-5">
      <TodaySummaryCard
        date="الجمعة 31 يوليو"
        income={2000}
        expenses={800}
        profit={1200}
        operations={3}
        projects={1}
      />

      <EventInputCard onSubmit={handleNewEvent} />
    </main>
  );
}