import { ReactNode } from "react";

type SolutionCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export default function SolutionCard({
  icon,
  title,
  description,
}: SolutionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition duration-300 border">

      <div className="text-blue-600 text-5xl mb-6">
        {icon}
      </div>

      <h3 className="text-2xl font-semibold mb-4">
        {title}
      </h3>

      <p className="text-gray-600 leading-7">
        {description}
      </p>

    </div>
  );
}