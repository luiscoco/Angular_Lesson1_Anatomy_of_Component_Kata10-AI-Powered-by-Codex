import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: `
    <section class="counter">
      <h2>{{ label }}</h2>
      <p>Count: {{ count() }}</p>
      <div class="actions">
        <button type="button" (click)="increment()">Increment</button>
        <button type="button" (click)="reset()">Reset</button>
      </div>
    </section>
  `,
  styles: [
    `
      .counter {
        border: 1px solid #c9c9c9;
        border-radius: 10px;
        padding: 16px;
        background: #f7f7f7;
      }

      .counter h2 {
        margin: 0 0 8px;
        font-size: 1.1rem;
      }

      .actions {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }

      button {
        border: 1px solid #2a2a2a;
        background: #ffffff;
        padding: 6px 10px;
        border-radius: 6px;
        cursor: pointer;
      }

      button:hover {
        background: #efefef;
      }
    `,
  ],
})
export class CounterComponent {
  @Input() label = 'Instance';

  readonly count = signal(0);

  increment(): void {
    this.count.update((value) => value + 1);
  }

  reset(): void {
    this.count.set(0);
  }
}
