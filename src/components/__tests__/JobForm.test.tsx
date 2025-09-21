import { render, screen, fireEvent } from "@testing-library/react";
import { JobForm } from "../JobForm";
import type { Job } from "../../pages/Home";

describe("JobForm", () => {
  it("renderiza os campos corretamente", () => {
    render(
      <JobForm
        onAddJob={() => {}}
        onUpdateJob={() => {}}
        editingJob={null}
      />
    );

    // Verifica se os inputs aparecem
    expect(screen.getByLabelText(/empresa/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/título da vaga/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  it("chama onAddJob ao enviar um novo formulário", () => {
    const mockAdd = jest.fn();
    render(
      <JobForm
        onAddJob={mockAdd}
        onUpdateJob={() => {}}
        editingJob={null}
      />
    );

    // Preenche os campos
    fireEvent.change(screen.getByLabelText(/empresa/i), {
      target: { value: "OpenAI" },
    });
    fireEvent.change(screen.getByLabelText(/título da vaga/i), {
      target: { value: "Frontend Developer" },
    });
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: "Entrevista" },
    });

    // Submete o formulário
    fireEvent.submit(screen.getByRole("form"));

    expect(mockAdd).toHaveBeenCalled();
    expect(mockAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        empresa: "OpenAI",
        titulo: "Frontend Developer",
        status: "Entrevista",
      })
    );
  });

  it("chama onUpdateJob ao editar um formulário existente", () => {
    const mockUpdate = jest.fn();
    const job: Job = {
      id: 1,
      empresa: "Google",
      titulo: "Backend Developer",
      status: "Aplicado",
    };

    render(
      <JobForm
        onAddJob={() => {}}
        onUpdateJob={mockUpdate}
        editingJob={job}
      />
    );

    // Altera o campo título
    fireEvent.change(screen.getByLabelText(/título da vaga/i), {
      target: { value: "Fullstack Developer" },
    });

    fireEvent.submit(screen.getByRole("form"));

    expect(mockUpdate).toHaveBeenCalled();
    expect(mockUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 1,
        empresa: "Google",
        titulo: "Fullstack Developer",
        status: "Aplicado",
      })
    );
  });
});
