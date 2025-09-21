import type { Job } from "../pages/Home";
import { FaTrash, FaEdit } from "react-icons/fa";
import { motion } from "framer-motion";

interface JobCardProps extends Job {
  onRemove: (id: number) => void;
  onEdit: (job: Job) => void;
}

export const JobCard = ({
  id,
  empresa,
  titulo,
  status,
  onRemove,
  onEdit,
}: JobCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aplicado":
        return "bg-[var(--color-primary)]/20 text-[var(--color-primary)]";
      case "Entrevista":
        return "bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]";
      case "Reprovado":
        return "bg-[var(--color-danger)]/20 text-[var(--color-danger)]";
      default:
        return "bg-gray-200 dark:bg-gray-700 text-[var(--color-text)]";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="bg-[var(--color-bg)] rounded-lg shadow p-4 flex justify-between items-center transition-colors"
    >
      <div>
        <h2 className="text-lg font-semibold">{titulo}</h2>
        <p className="text-[var(--color-text)] opacity-70">{empresa}</p>
      </div>
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
          status
        )}`}
      >
        {status}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit({ id, empresa, titulo, status })}
          className="text-yellow-500 hover:text-yellow-700 font-bold"
        >
          <FaEdit />
        </button>
        <button
          onClick={() => onRemove(id)}
          className="text-[var(--color-danger)] hover:opacity-80 font-bold"
        >
          <FaTrash />
        </button>
      </div>
    </motion.div>
  );
};
