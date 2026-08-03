import Card from "../../../components/ui/Card";

type TodaySummaryCardProps = {
  date: string;
  income: number;
  expenses: number;
  profit: number;
  operations: number;
  projects: number;
};

export default function TodaySummaryCard({
  date,
  income,
  expenses,
  profit,
  operations,
  projects,
}: TodaySummaryCardProps) {
  return (
    <Card className="p-5">

      <div className="flex items-center justify-between">

        <span className="rounded-full bg-lime-300 px-4 py-1 font-semibold">
          اليوم
        </span>

        <h2 className="text-3xl font-light">
          {date}
        </h2>

      </div>

      <hr className="my-5" />

      <div className="space-y-5">

        <div className="flex items-center justify-between">

          <span className="text-4xl text-green-600">
            DH {income.toLocaleString()}
          </span>

          <span className="text-2xl">
            دخل اليوم
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-4xl text-red-500">
            DH {expenses.toLocaleString()}
          </span>

          <span className="text-2xl">
            خرج اليوم
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div>

            <span className="text-4xl font-medium">
              DH {profit.toLocaleString()}
            </span>

            <div className="mt-1 h-1 rounded bg-blue-500" />

          </div>

          <span className="text-2xl">
            الربح المؤقت
          </span>

        </div>

      </div>

      <hr className="my-5" />

      <div className="flex justify-end gap-3">

        <span className="rounded-full bg-gray-100 px-4 py-1">
          {projects} مشروع
        </span>

        <span className="rounded-full bg-gray-100 px-4 py-1">
          {operations} عمليات
        </span>

      </div>

    </Card>
  );
}