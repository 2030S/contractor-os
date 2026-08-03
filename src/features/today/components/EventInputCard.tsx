import { useState } from "react";
import Card from "../../../components/ui/Card";

type EventInputCardProps = {
  onSubmit: (message: string) => void;
};

export default function EventInputCard({
  onSubmit,
}: EventInputCardProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim()) return;

    onSubmit(message);

    setMessage("");
  };

  return (
    <Card className="mt-5">

      <h2 className="text-xl font-semibold">
        شنو وقع؟
      </h2>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="احكي شنو وقع..."
        rows={7}
        className="
          mt-4
          w-full
          resize-none
          rounded-xl
          border
          border-gray-200
          p-4
          outline-none
        "
      />

      <div className="mt-4 flex justify-end">

        <button
          onClick={handleSubmit}
          className="
            rounded-full
            bg-blue-600
            px-6
            py-3
            text-white
            hover:bg-blue-700
          "
        >
          إرسال
        </button>

      </div>

    </Card>
  );
}