import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ContatoItem from "./ContatoItem.jsx";
import FormularioContato from "./FormularioContato.jsx";
import ListaContatos from "./ListaContatos.jsx";

const contato = {
  _id: "672a1f9c8e4b3d2a1c0b9e77",
  nome: "Ana Silva",
  telefone: "(67) 99999-9999",
  email: "ana@email.com",
  categoria: "Pessoal",
};

describe("ContatoItem", () => {
  it("renderiza os campos do contato", () => {
    render(<ContatoItem contato={contato} onEditar={() => {}} onExcluir={() => {}} />);

    expect(screen.getByText("Ana Silva")).toBeInTheDocument();
    expect(screen.getByText(/99999-9999/)).toBeInTheDocument();
    expect(screen.getByText(/ana@email.com/)).toBeInTheDocument();
    expect(screen.getByText("Pessoal")).toBeInTheDocument();
  });

  it("chama onEditar com o contato ao clicar em Editar", () => {
    const onEditar = vi.fn();
    render(<ContatoItem contato={contato} onEditar={onEditar} onExcluir={() => {}} />);

    fireEvent.click(screen.getByRole("button", { name: /editar/i }));

    expect(onEditar).toHaveBeenCalledWith(contato);
  });
});

describe("FormularioContato", () => {
  it("mostra mensagem de validação ao enviar vazio, sem chamar onSalvar", () => {
    const onSalvar = vi.fn();
    render(
      <FormularioContato
        contatoEmEdicao={null}
        onSalvar={onSalvar}
        onCancelar={() => {}}
        salvando={false}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /cadastrar/i }));

    expect(screen.getByText(/pelo menos 2 caracteres/i)).toBeInTheDocument();
    expect(onSalvar).not.toHaveBeenCalled();
  });
});

describe("ListaContatos", () => {
  it("mostra mensagem quando não há contatos", () => {
    render(
      <ListaContatos
        contatos={[]}
        onEditar={() => {}}
        onExcluir={() => {}}
        desabilitado={false}
      />
    );

    expect(screen.getByText(/nenhum contato/i)).toBeInTheDocument();
  });
});