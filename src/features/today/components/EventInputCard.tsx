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
    const text = message.trim();

    if (!text) return;

    onSubmit(text);

    setMessage("");
  };

  return (
    <Card className="mt-5">
      <h2 className="text-xl font-semibold">شنو وقع اليوم؟</h2>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="مثال: مشيت عند أحمد وخديت دفعة 3000 درهم..."
        rows={6}
        className="
          mt-4
          w-full
          resize-none
          rounded-xl
          border
          border-gray-200
          p-4
          outline-none
          focus:border-blue-500
        "
      />

      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSubmit}
          className="
            rounded-xl
            bg-blue-600
            px-6
            py-3
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
        >
          إرسال
        </button>
      </div>
    </Card>
  );
}