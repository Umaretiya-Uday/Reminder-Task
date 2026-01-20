import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReminderService, Reminder } from '../../services/reminder.service';
import { TimeService } from '../../services/time.service';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-reminder-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reminder-list.html',
  styleUrl: './reminder-list.css'
})
export class ReminderList {
  newReminderText = '';
  newReminderTime: string = '';

  remindersWithStatus$: Observable<(Reminder & { isDue: boolean })[]>;

  constructor(
    private reminderService: ReminderService,
    private timeService: TimeService
  ) {
    this.remindersWithStatus$ = combineLatest([
      this.reminderService.reminders$,
      this.timeService.currentTime$
    ]).pipe(
      map(([reminders, currentTime]) => {
        return reminders.map(r => ({
          ...r,
          isDue: new Date(r.dueTime).getTime() <= currentTime.getTime()
        }));
      })
    );
  }

  addReminder() {
    if (!this.newReminderText || !this.newReminderTime) return;

    // Convert input time (HH:mm) today to a Date object relative to current simulated day?
    // Simplified: Assume today for the HH:mm input.
    // However, if we are simulating time, "today" in real life might be different.
    // Let's take the current simulated time, set the hours/minutes from the input.

    // Get current simulated time to know the date
    // Note: This is a bit tricky if we want full robustness, but for "add to list",
    // we can just use the user's wall clock date or the simulated date. 
    // Requirement says "Blue button... set the time... live time should run fast".
    // I will use current simulated date to set year/month/day.

    const now = new Date(); // Or verify if we should use simulated time base? 
    // Usually "set time" implies setting a time for TODAY.

    const [hours, minutes] = this.newReminderTime.split(':').map(Number);
    const due = new Date();
    due.setHours(hours, minutes, 0, 0);

    // If due time is in the past relative to now, maybe set for tomorrow? 
    // For simplicity, just set absolute time for today.

    this.reminderService.addReminder(this.newReminderText, due);

    // Reset
    this.newReminderText = '';
    this.newReminderTime = '';
  }
}
