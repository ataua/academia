interface IErr extends Error {
    code: number
}

export default class Err extends Error implements IErr {
    constructor ( code: number, message: string ) {
        super(message)
        this.code = code
    }
    code: number
}
