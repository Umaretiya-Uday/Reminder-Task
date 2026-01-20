import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeService } from '../../services/time.service';

@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clock.html',
  styleUrl: './clock.css'
})
export class Clock {
  constructor(public timeService: TimeService) { }

  toggleSpeed() {
    this.timeService.toggleSpeed();
  }
}
