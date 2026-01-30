import { HttpClient } from "@angular/common/http"
import { Observable } from "rxjs"
import { Injectable } from "@angular/core"
import { ConfigService } from './config.service'
import { Pessoa } from "../models/pessoa"

@Injectable({ providedIn: 'root' })
export class PessoaService {
    private baseUrl: string

    constructor(readonly http: HttpClient, private config: ConfigService) {
        this.baseUrl = this.config.get('apiUrl') || '/api'
    }

    getPessoas(): Observable<Pessoa[]> {
        return this.http.get<Pessoa[]>(`${this.baseUrl}/pessoas`)
    }

    updatePessoaEndereco(id: number, body: any) {
        return this.http.patch(`${this.baseUrl}/pessoas/${id}/endereco`, body)
    }
}