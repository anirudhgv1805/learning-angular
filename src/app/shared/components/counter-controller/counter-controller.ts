import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-counter-controller',
  imports: [],
  templateUrl: './counter-controller.html',
  styleUrl: './counter-controller.scss',
})
export class CounterController {

  @Input({ required: true }) counterValue!: number
  @Output() counterUpdate = new EventEmitter<number>();
  incrementCounter() {
    this.counterUpdate.emit(this.counterValue + 1);
  }

  decrementCounter() {
    this.counterUpdate.emit(this.counterValue - 1);
  }

  resetCounter() {
    this.counterUpdate.emit(0);

  }
}
