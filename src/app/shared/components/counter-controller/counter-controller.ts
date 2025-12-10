import { Component, output, Input } from '@angular/core';

@Component({
  selector: 'app-counter-controller',
  imports: [],
  templateUrl: './counter-controller.html',
  styleUrl: './counter-controller.scss',
})
export class CounterController {
  @Input({ required: true }) counterValue!: number;
  updatedValue = output<number>();
  handleReset() {
    this.updatedValue.emit(0);
  }
  handleDecrement() {
    this.updatedValue.emit(this.counterValue - 1);
  }
  handleIncrement() {
    this.updatedValue.emit(this.counterValue + 1);
  }


}
