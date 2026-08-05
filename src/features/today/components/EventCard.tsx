type EventCardProps = {
  message: string;
  time: string;
};

export default function EventCard({
  message,
  time,
}: EventCardProps) {
  return (
    <div className="mt-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

      <p className="text-gray-900">
        {message}
      </p>

      <p className="mt-2 text-sm text-gray-400">
        {time}
      </p>

    </div>
  );
}