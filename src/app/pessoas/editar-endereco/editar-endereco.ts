import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Endereco } from '../../models/endereco';

@Component({
  selector: 'app-editar-endereco',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-endereco.html',
  styleUrl: './editar-endereco.css',
})
export class EditarEndereco {
  @Input() endereco!: Endereco;
  @Input() nomePessoa: string = '';

  @Output() aoSalvar = new EventEmitter<Endereco>();
  @Output() aoFechar = new EventEmitter<void>();

  enderecoEdicao!: Endereco;
  carregando = false;

  ngOnInit() {
    this.enderecoEdicao = { ...this.endereco };
  }

  salvar() {
    if (this.carregando) return;
    this.carregando = true;
    this.aoSalvar.emit(this.enderecoEdicao);
  }

  fechar() {
    this.aoFechar.emit();
  }
}
