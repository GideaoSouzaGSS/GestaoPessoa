import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaPessoas } from "./pessoas/lista-pessoas/lista-pessoas";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaPessoas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-list');
}
