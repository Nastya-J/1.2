import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrls: ['./counter.css']
})
export class CounterComponent {
  // Переменная для хранения текущего значения счетчика
  count: number = 0;

  // Метод для увеличения счетчика
  increment(): void {
    this.count++;
  }

  // Метод для уменьшения счетчика
  decrement(): void {
    this.count--;
  }

  // Метод для сброса счетчика
  reset(): void {
    this.count = 0;
  }
}
