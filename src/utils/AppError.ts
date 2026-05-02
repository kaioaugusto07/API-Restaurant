class AppError {
    mensage: string;
    statusCode: number;

    constructor(mensage: string, statusCode: number = 400) {
        this.mensage = mensage;
        this.statusCode = statusCode;
    }
}

export { AppError }