type ReportButtonProps = {
  onClick?: () => void;
};

export default function ReportButton({
  onClick,
}: ReportButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        fixed
        bottom-6
        left-1/2
        -translate-x-1/2
        w-[90%]
        max-w-md
        rounded-2xl
        bg-blue-600
        py-4
        text-lg
        font-semibold
        text-white
        shadow-lg
        transition
        hover:bg-blue-700
      "
    >
      📄 طلب تقرير
    </button>
  );
}