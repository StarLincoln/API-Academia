// ============================================================
// 🎯 TAREFA: Crie 3 classes de erro!
// ============================================================
//
// 1. AppError extends Error
//    - constructor(statusCode: number, message: string)
//    - super(message), this.name = "AppError"
//
// 2. NotFoundError extends AppError
//    - constructor(recurso: string)
//    - super(404, `${recurso} não encontrado`)
//
// 3. ValidationError extends AppError
//    - constructor(erros: string[])
//    - super(400, "Dados inválidos"), erros público
//
// Exporte as 3!
// ============================================================

class AppError extends Error {
    statusCode: number

    constructor(statusCode: number, message: string) {
        super(message)
        this.name = "AppError"
        this.statusCode = statusCode
    }
}

class NotFoundError extends AppError {
    constructor(recurso: string){
        super(404, recurso+" não encontrado")
    }
}

class ValidationError extends AppError {
    public erros: string[]

    constructor(erros: string[]) {
        super(400, "Dados inválidos")
        this.erros = erros
    }
}