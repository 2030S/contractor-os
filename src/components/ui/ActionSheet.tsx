type ActionItem = {
  label: string;
  onClick: () => void;
  danger?: boolean;
};

type ActionSheetProps = {
  open: boolean;
  title?: string;
  actions: ActionItem[];
  onClose: () => void;
};

export default function ActionSheet({
  open,
  title,
  actions,
  onClose,
}: ActionSheetProps) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-white p-5 shadow-2xl animate-in slide-in-from-bottom duration-200">

        {/* Handle */}
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" />

        {title && (
          <h2 className="mb-4 text-center text-lg font-semibold">
            {title}
          </h2>
        )}

        <div className="space-y-2">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                action.onClick();
                onClose();
              }}
              className={`w-full rounded-xl p-4 text-left text-lg transition
                ${
                  action.danger
                    ? "text-red-600 hover:bg-red-50"
                    : "hover:bg-gray-100"
                }`}
            >
              {action.label}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-gray-100 p-4 font-semibold hover:bg-gray-200"
        >
          إلغاء
        </button>
      </div>
    </>
  );
}