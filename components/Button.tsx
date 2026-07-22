"use client";

export default function Button({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <button
      className="
      rounded-xl
      bg-gradient-to-r
      from-blue-600
      to-indigo-600
      px-8
      py-4
      font-semibold
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-2xl
      active:scale-95
    "
    >
      {children}
    </button>
  );
}