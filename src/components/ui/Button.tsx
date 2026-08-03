type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export default function Button({
  children,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        rounded-2xl
        px-5
        py-3
        font-medium
        bg-blue-600
        text-white
        hover:bg-blue-700
        transition
        ${className}
      `}
    >
      {children}
    </button>
  );
}