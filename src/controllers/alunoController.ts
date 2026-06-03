// ============================================================
// 🎯 TAREFA: Crie o Controller com try/catch + next(erro)!
// ============================================================
//
// import { Request, Response, NextFunction } from "express";
// import { AlunoModel } from "../models/alunoModel";
// import { ApiResponse, AlunoParams, FiltroQuery, CriarAlunoDTO } from "../interfaces";
// import { Aluno } from "../entities/Aluno";
//
// const model = new AlunoModel();
//
// 5 funções API (try/catch + next):
//   listar:      model.listarTodos() + filtro por plano e ativo
//   buscarPorId: model.buscarPorId(Number(req.params.id))
//   criar:       model.criar(req.body as CriarAlunoDTO) → 201
//   atualizar:   model.atualizarAluno(id, req.body)
//   remover:     model.remover(id)
//
// O Model usa Aluno.validar() → throw. Controller NÃO valida!
// ============================================================

import { Request, Response, NextFunction } from "express";
import { AlunoModel } from "../models/alunoModel";

const model = new AlunoModel();

export const listar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const alunos = await model.listarTodos();
    res.json(alunos);
  } catch (err) {
    next(err);
  }
};

export const buscarPorId = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aluno = await model.buscarPorId(Number(req.params.id));
    res.json(aluno);
  } catch (err) {
    next(err);
  }
};

export const criar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aluno = await model.criar(req.body);
    res.status(201).json(aluno);
  } catch (err) {
    next(err);
  }
};

export const atualizar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aluno = await model.atualizarAluno(Number(req.params.id), req.body);
    res.json(aluno);
  } catch (err) {
    next(err);
  }
};

export const deletar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await model.remover(Number(req.params.id));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};