import { Endereco } from "./endereco";

export interface Pessoa {
    id: number;
    nome: string;
    email: string;
    endereco: Endereco;
}
