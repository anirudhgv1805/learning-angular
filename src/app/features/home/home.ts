import { Component } from '@angular/core';
import { Counter } from "../../shared/components/counter/counter";
import { CounterController } from "../../shared/components/counter-controller/counter-controller";

@Component({
  selector: 'app-home',
  imports: [Counter, CounterController],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected counterValue: number = 0
  
  updateCounterValue(updateCounterValue : number) {
    this.counterValue = updateCounterValue;
  }

}
