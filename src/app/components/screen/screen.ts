import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Clock } from '../clock/clock';
import { ReminderList } from '../reminder-list/reminder-list';

@Component({
    selector: 'app-screen',
    standalone: true,
    imports: [CommonModule, Clock, ReminderList],
    templateUrl: './screen.html',
    styleUrl: './screen.css'
})
export class Screen { }
