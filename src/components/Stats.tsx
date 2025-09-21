import type { Job } from "../pages/Home";

interface StatsProps {
  jobs: Job[];
}

export const Stats = ({ jobs }: StatsProps) => {
  const total = jobs.length;
  const aplicados = jobs.filter((j) => j.status === "Aplicado").length;
  const entrevista = jobs.filter((j) => j.status === "Entrevista").length;
  const reprovados = jobs.filter((j) => j.status === "Reprovado").length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6 max-w-3xl mx-auto">
      <div className="bg-[var(--color-bg)] p-4 rounded-lg shadow text-center">
        <p className="text-sm text-[var(--color-text)] opacity-70">Total</p>
        <p className="text-xl font-bold">{total}</p>
      </div>
      <div className="bg-[var(--color-primary)]/20 p-4 rounded-lg shadow text-center">
        <p className="text-[var(--color-primary)] text-sm">Aplicados</p>
        <p className="text-xl font-bold text-[var(--color-primary)]">
          {aplicados}
        </p>
      </div>
      <div className="bg-[var(--color-secondary)]/20 p-4 rounded-lg shadow text-center">
        <p className="text-[var(--color-secondary)] text-sm">Entrevistas</p>
        <p className="text-xl font-bold text-[var(--color-secondary)]">
          {entrevista}
        </p>
      </div>
      <div className="bg-[var(--color-danger)]/20 p-4 rounded-lg shadow text-center">
        <p className="text-[var(--color-danger)] text-sm">Reprovados</p>
        <p className="text-xl font-bold text-[var(--color-danger)]">
          {reprovados}
        </p>
      </div>
    </div>
  );
};
