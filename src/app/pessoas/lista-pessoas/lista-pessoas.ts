import { Component, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { PessoaService } from '../../services/pessoas-service';
import { Pessoa } from '../../models/pessoa';
import { Endereco } from '../../models/endereco';
import { EditarEndereco } from '../editar-endereco/editar-endereco';

@Component({
  selector: 'app-lista-pessoas',
  standalone: true,
  imports: [AsyncPipe, CommonModule, EditarEndereco],
  templateUrl: './lista-pessoas.html',
  styleUrl: './lista-pessoas.css',
})
export class ListaPessoas implements OnInit {
  dadosPessoas$!: Observable<Pessoa[]>;
  pessoaParaEditar = signal<Pessoa | null>(null);

  constructor(private pessoasService: PessoaService) { }

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.dadosPessoas$ = this.pessoasService.getPessoas();
  }

  abrirModal(pessoa: Pessoa) {
    this.pessoaParaEditar.set(pessoa);
  }

  fecharModal() {
    this.pessoaParaEditar.set(null);
  }

  atualizarEndereco(novoEndereco: Endereco) {
    const pessoa = this.pessoaParaEditar();
    if (!pessoa) return;

    this.pessoasService.updatePessoaEndereco(pessoa.id, novoEndereco).subscribe({
      next: () => {
        this.fecharModal();
        this.carregarDados();
      },
      error: (err) => {
        console.error('Falha ao atualizar:', err);
        alert('Erro ao salvar endereço.');
      }
    });
  }
}
