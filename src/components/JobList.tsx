import { JobCard } from "./JobCard";
import type { Job } from "../pages/Home";
import { AnimatePresence } from "framer-motion";

interface JobListProps {
  candidaturas: Job[];
  onRemoveJob: (id: number) => void;
  onEditJob: (job: Job) => void;
}

export const JobList = ({
  candidaturas,
  onRemoveJob,
  onEditJob,
}: JobListProps) => {
  if (candidaturas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <p className="text-gray-500 text-lg mb-4">
          Nenhuma vaga cadastrada ainda.
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {candidaturas.map((vaga) => (
        <JobCard
          key={vaga.id}
          id={vaga.id}
          empresa={vaga.empresa}
          titulo={vaga.titulo}
          status={vaga.status}
          onRemove={onRemoveJob}
          onEdit={() => onEditJob(vaga)}
        />
      ))}
    </AnimatePresence>
  );
};
