import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { AddJobButton } from "../components/AddJobButton";
import { JobList } from "../components/JobList";
import { JobForm } from "../components/JobForm";
import toast from "react-hot-toast";
import { Stats } from "../components/Stats";

export interface Job {
  id: number;
  empresa: string;
  titulo: string;
  status: string;
}

export const Home = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  // Carregar do LocalStorage ao iniciar
  useEffect(() => {
    try {
      const storedJobs = localStorage.getItem("jobs");
      if (storedJobs) setJobs(JSON.parse(storedJobs));
    } catch (error) {
      console.error("Erro ao carregar jobs do localStorage:", error);
      setJobs([]);
    }
  }, []);

  // Salvar jobs no LocalStorage sempre que mudar
  useEffect(() => {
    try {
      localStorage.setItem("jobs", JSON.stringify(jobs));
    } catch (error) {
      console.error("Erro ao salvar jobs no localStorage:", error);
    }
  }, [jobs]);

  const addJob = (newJob: Job) => {
    setJobs([...jobs, { ...newJob, id: Date.now() }]);
    setShowForm(false);
    toast.success("Vaga adicionada com sucesso!");
  };

  const updateJob = (updatedJob: Job) => {
    setJobs(jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
    setEditingJob(null);
    setShowForm(false);
    toast.success("Vaga atualizada com sucesso!");
  };

  const removeJob = (id: number) => {
    setJobs(jobs.filter((job) => job.id !== id));
    toast.error("Vaga removida!");
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const filteredJobs =
    filter === "all" ? jobs : jobs.filter((job) => job.status === filter);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] p-6 cursor-default transition-colors">
      <Header />
      <Stats jobs={jobs} />

      {/* Botões de filtro */}
      <div className="flex gap-3 my-4 overflow-x-auto pb-2">
        {["all", "Aplicado", "Entrevista", "Reprovado"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded whitespace-nowrap transition-colors ${
              filter === f
                ? "bg-[var(--color-primary)] text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            {f === "all" ? "Todas" : f}
          </button>
        ))}
      </div>

      {/* Botão principal de adicionar vaga */}
      <AddJobButton
        onClick={() => {
          setEditingJob(null);
          setShowForm(!showForm);
        }}
      />

      {/* Formulário de adicionar/editar vaga */}
      {showForm && (
        <JobForm
          onAddJob={addJob}
          onUpdateJob={updateJob}
          editingJob={editingJob}
        />
      )}

      {/* Lista de candidaturas */}
      <JobList
        candidaturas={filteredJobs}
        onRemoveJob={removeJob}
        onEditJob={handleEditJob}
      />
    </div>
  );
};
