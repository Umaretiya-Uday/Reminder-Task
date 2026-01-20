import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class TimeService {
    private _speed = new BehaviorSubject<number>(1);
    private _currentTime = new BehaviorSubject<Date>(new Date());

    readonly currentTime$ = this._currentTime.asObservable();
    readonly isFast$ = this._speed.pipe(map(s => s > 1));

    constructor() {
        // Tick every second
        timer(0, 1000).subscribe(() => {
            const current = this._currentTime.value.getTime();
            const speed = this._speed.value;
            // Normal: 1 sec = 1 sec
            // Fast: 1 sec = 1 minute (60 seconds)
            const increment = speed === 1 ? 1000 : 60000;
            this._currentTime.next(new Date(current + increment));
        });
    }

    toggleSpeed() {
        this._speed.next(this._speed.value === 1 ? 60 : 1);
    }
}
