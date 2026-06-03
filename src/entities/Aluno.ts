// ============================================================
// 🎯 TAREFA: Crie a CLASSE Aluno aqui!
// ============================================================
// Veja como o professor fez a classe Animal no Pet Shop.
// Sua classe Aluno deve seguir o MESMO padrão:
//
// import { IEntidade, Plano, CriarAlunoDTO } from "../interfaces";
// import { ValidationError } from "../errors";
//
// const PLANOS_VALIDOS: Plano[] = ["Básico", "Premium", "VIP"];
//
// export class Aluno implements IEntidade {
//
//   Propriedades PRIVADAS:
//     _id, _nome, _email, _plano, _mensalidade, _ativo
//
//   Constructor:
//     (id, nome, email, plano, mensalidade, ativo = true)
//
//   Getters: id, nome, email, plano, mensalidade, ativo
//
//   Setters com validação:
//     nome: não pode ser vazio
//     email: deve conter "@"
//     plano: deve estar na lista
//     mensalidade: deve ser > 0
//
//   Métodos de domínio:
//     desativar(): void — this._ativo = false
//     ativar(): void — this._ativo = true
//     descrever(): string — "Nome (Plano, R$ X, ativo/inativo)"
//
//   Método estático:
//     static validar(dados: CriarAlunoDTO): void — throw ValidationError
//
//   Serialização:
//     static fromJSON(obj: any): Aluno
//     toJSON(): Record<string, unknown>
// }
// ============================================================

import { IEntidade, Plano, CriarAlunoDTO } from "../interfaces";
import { ValidationError } from "../errors";

const PLANOS_VALIDOS: Plano[] = ["Básico", "Premium", "VIP"];

export class Aluno implements IEntidade {
  private _id: number;
  private _nome!: string;
  private _email!: string;
  private _plano!: Plano;
  private _mensalidade!: number;
  private _ativo: boolean;

  constructor(
    id: number,
    nome: string,
    email: string,
    plano: Plano,
    mensalidade: number,
    ativo: boolean = true
  ) {
    this._id = id;
    this.nome = nome;
    this.email = email;
    this.plano = plano;
    this.mensalidade = mensalidade;
    this._ativo = ativo;
  }

  // 🔓 GETTERS
  get id() {
    return this._id;
  }

  get nome() {
    return this._nome;
  }

  get email() {
    return this._email;
  }

  get plano() {
    return this._plano;
  }

  get mensalidade() {
    return this._mensalidade;
  }

  get ativo() {
    return this._ativo;
  }

  // ✏️ SETTERS COM VALIDAÇÃO
  set nome(valor: string) {
    if (!valor || valor.trim() === "") {
      throw new ValidationError(["Nome não pode ser vazio"]);
    }
    this._nome = valor;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new ValidationError(["Email inválido"]);
    }
    this._email = valor;
  }

  set plano(valor: Plano) {
    if (!PLANOS_VALIDOS.includes(valor)) {
      throw new ValidationError(["Plano inválido"]);
    }
    this._plano = valor;
  }

  set mensalidade(valor: number) {
    if (valor <= 0) {
      throw new ValidationError(["Mensalidade deve ser maior que 0"]);
    }
    this._mensalidade = valor;
  }

  // 🧠 MÉTODOS DE DOMÍNIO
  desativar(): void {
    this._ativo = false;
  }

  ativar(): void {
    this._ativo = true;
  }

  descrever(): string {
    return `${this._nome} (${this._plano}, R$ ${this._mensalidade}, ${
      this._ativo ? "ativo" : "inativo"
    })`;
  }

  // 🧪 VALIDAÇÃO DE DTO
  static validar(dados: CriarAlunoDTO): void {
    const erros: string[] = [];

    if (!dados.nome || dados.nome.trim() === "") {
      erros.push("Nome é obrigatório");
    }

    if (!dados.email || !dados.email.includes("@")) {
      erros.push("Email inválido");
    }

    if (!dados.plano || !PLANOS_VALIDOS.includes(dados.plano)) {
      erros.push("Plano inválido");
    }

    if (!dados.mensalidade || dados.mensalidade <= 0) {
      erros.push("Mensalidade deve ser maior que 0");
    }

    if (erros.length > 0) {
      throw new ValidationError(erros);
    }
  }

  // 🔄 JSON → OBJETO
  static fromJSON(obj: any): Aluno {
    return new Aluno(
      obj.id,
      obj.nome,
      obj.email,
      obj.plano,
      obj.mensalidade,
      obj.ativo
    );
  }

  // 🔄 OBJETO → JSON
  toJSON(): Record<string, unknown> {
    return {
      id: this._id,
      nome: this._nome,
      email: this._email,
      plano: this._plano,
      mensalidade: this._mensalidade,
      ativo: this._ativo,
    };
  }
}