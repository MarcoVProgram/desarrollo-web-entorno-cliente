import { Service } from '@angular/core';
import { Iworker } from '../interfaces/worker.interface';

@Service()
export class WorkerService {
    private arrayWorkers: Iworker[];

    constructor() {
        this.arrayWorkers = [];
    }

    addWorker(worker: Iworker): void {
        this.arrayWorkers.push(worker);
    }

    getAllWorkers(): Iworker[] {
        return this.arrayWorkers;
    }

    removeAllWorkers(): void {
        this.arrayWorkers.splice(0, this.arrayWorkers.length);
    }
}
