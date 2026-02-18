/* eslint-disable @typescript-eslint/no-explicit-any */

type Event = {
    eventName: string,
    callback: (val?: any) => any
}

let instance: EventEmitter | null = null;

export class EventEmitter {
    events: Event[] = [];

    constructor() {
        if (instance) {
            throw new Error('EventEmitter is already exist');
        }

        // eslint-disable-next-line @typescript-eslint/no-this-alias
        instance = this;
    }

    listen(eventName: string, cb: (val: any) => any ) {
        this.events = [...this.events, { eventName, callback: cb }];
    }


    removeListener(eventName: string, cb: (val: any) => any) {
        this.events = this.events.filter(
            (event) => event.eventName !== eventName && event.callback !== cb
        )
    }

    dispatch(name: string, data?: any) {
        this.events.forEach(({ eventName, callback }) => {
            if (eventName === name) {
                callback(data);
            }
        })
    }
}

export const emitter = new EventEmitter();
