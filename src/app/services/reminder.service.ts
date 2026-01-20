import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Reminder {
    id: number;
    text: string;
    dueTime: Date;
}

@Injectable({
    providedIn: 'root'
})
export class ReminderService {
    private _reminders = new BehaviorSubject<Reminder[]>([]);
    readonly reminders$ = this._reminders.asObservable();

    constructor() { }

    addReminder(text: string, dueTime: Date) {
        const current = this._reminders.value;
        const newReminder: Reminder = {
            id: Date.now(), // simple ID
            text,
            dueTime
        };
        this._reminders.next([...current, newReminder]);
    }
}
