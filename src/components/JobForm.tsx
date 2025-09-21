import { useState, useEffect } from "react";
import type { Job } from "../pages/Home";
import { motion } from "framer-motion";

interface JobFormProps {
  onAddJob: (job: Job) => void;
  onUpdateJob: (job: Job) => void;
  editingJob: Job | null;
}

export const JobForm = ({
  onAddJob,
  onUpdateJob,
  editingJob,
}: JobFormProps) => {
  const [empresa, setEmpresa] = useState("");
  const [titulo, setTitulo] = useState("");
  const [status, setStatus] = useState("Aplicado");

  useEffect(() => {
    if (editingJob) {
      setEmpresa(editingJob.empresa);
      setTitulo(editingJob.titulo);
      setStatus(editingJob.status);
    } else {
      setEmpresa("");
      setTitulo("");
      setStatus("Aplicado");
    }
  }, [editingJob]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empresa || !titulo) return;

    const jobData: Job = editingJob
      ? { ...editingJob, empresa, titulo, status }
      : { id: 0, empresa, titulo, status };

    if (editingJob) {
      onUpdateJob(jobData);
    } else {
      onAddJob(jobData);
    }

    setEmpresa("");
    setTitulo("");
    setStatus("Aplicado");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="bg-[var(--color-bg)] p-4 rounded-lg shadow mb-6 max-w-md mx-auto transition-colors"
    >
      <div className="mb-3">
        <label className="block text-sm font-medium">Empresa</label>
        <input
          type="text"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          className="w-full p-2 border rounded bg-[var(--color-bg)] text-[var(--color-text)]"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Título da Vaga</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="w-full p-2 border rounded bg-[var(--color-bg)] text-[var(--color-text)]"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-2 border rounded bg-[var(--color-bg)] text-[var(--color-text)]"
        >
          <option>Aplicado</option>
          <option>Entrevista</option>
          <option>Reprovado</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-[var(--color-primary)] text-white py-2 rounded-lg hover:opacity-90 transition"
      >
        {editingJob ? "Atualizar" : "Salvar"}
      </button>
    </motion.form>
  );
};
