// ============================================================
// 🎯 TAREFA: Crie o Repository<T> genérico!
// ============================================================
// IGUAL ao do professor (Pet Shop), mas vocês escrevem!
//
// import { readFile, writeFile } from "fs/promises";
// import { IEntidade } from "../interfaces";
// import { NotFoundError } from "../errors";
//
// export class JsonRepository<T extends IEntidade> {
//   constructor(
//     private arquivo: string,
//     private fromJSON: (obj: any) => T  // ← função de conversão!
//   ) {}
//
//   Métodos PRIVATE:
//     carregar(): converte JSON → instâncias com this.fromJSON(obj)
//     salvar(): JSON.stringify chama toJSON() automaticamente
//
//   Métodos PUBLIC:
//     listarTodos, buscarPorId (throw NotFoundError),
//     adicionar, atualizar, remover
// }
// ============================================================

import { readFile, writeFile } from "fs/promises";
import { IEntidade } from "../interfaces";
import { NotFoundError } from "../errors";

export class JsonRepository<T extends IEntidade> {
    constructor(
        private arquivo: string,
        private fromJSON: (obj: any) => T  // ← função de conversão!
    ){}

    private async carregar() {
        const dadoBruto = await readFile(this.arquivo, "utf-8")
        const jason = JSON.parse(dadoBruto)

        return jason.map((obj: any) => this.fromJSON(obj))
    }
    private async salvar(dados: any) {
        await writeFile(this.arquivo, JSON.stringify(dados, null, 2))
    }


    public async listarTodos() {
        return this.carregar()
    }
    public async buscarPorId(id: number) {
        const dados: any[] = await this.carregar()
        const index = dados.findIndex(x => x.id === index)

        if(index === -1) throw new NotFoundError("id inválido")

        return dados[index]
    }
    public async adicionar(add: any) {
        const dados = await this.carregar()
        dados.push(add)
        this.salvar(dados)
    }
    public async atualizar(id: number, dado: any){
        const dados: any[] = await this.carregar()
        const index = dados.findIndex(x => x.id = id)
        if(index === -1) throw new NotFoundError("Id inexistente")

        dados[index] = dado

        this.salvar(dados)
    }
    public async remover(id: number) {
        const dados: any[] = await this.carregar()
        const index = dados.findIndex(x => x.id === id)
        if(index === -1) throw new NotFoundError("Id Inexistente")

        dados.splice(index, 1)

        await this.salvar(dados)
    }
}