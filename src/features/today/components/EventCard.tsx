type EventCardProps = {
  message: string;
  time: string;
  onMoreClick?: () => void;
};

export default function EventCard({
  message,
  time,
  onMoreClick,
}: EventCardProps) {
  return (
    <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm">

      <div className="flex items-start justify-between">

        <p className="flex-1 text-base text-gray-800 break-words">
          {message}
        </p>

        <button
          onClick={onMoreClick}
          className="ml-3 rounded-lg p-2 transition hover:bg-gray-100"
        >
          ⋮
        </button>

      </div>

      <p className="mt-3 text-sm text-gray-400">
        {time}
      </p>

    </div>
  );
}