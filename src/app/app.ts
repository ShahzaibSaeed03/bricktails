import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BrickTales } from "./components/brick-tales/brick-tales";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BrickTales],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bricktales');
}
