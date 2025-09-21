interface AddJobButtonProps {
  onClick: () => void;
}

export const AddJobButton = ({ onClick }: AddJobButtonProps) => {
  return (
    <div className="flex justify-center mb-6">
      <button
        onClick={onClick}
        className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 transition"
      >
        + Adicionar Nova Vaga
      </button>
    </div>
  );
};
