import { Component } from '@angular/core';
import { CounterComponent } from './counter/counter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Переменная для интерполяции слова hello
  helloMessage: string = 'hello';
}