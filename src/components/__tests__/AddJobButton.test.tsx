import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddJobButton } from "../AddJobButton";

describe("AddJobButton", () => {
  it("renderiza o botão corretamente", () => {
    render(<AddJobButton onClick={() => {}} />);

    // verifica se o botão aparece
    expect(
      screen.getByRole("button", { name: /adicionar nova vaga/i })
    ).toBeInTheDocument();
  });

  it("dispara a função ao clicar", async () => {
    const mockFn = jest.fn();
    render(<AddJobButton onClick={mockFn} />);

    await userEvent.click(screen.getByRole("button"));

    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});
