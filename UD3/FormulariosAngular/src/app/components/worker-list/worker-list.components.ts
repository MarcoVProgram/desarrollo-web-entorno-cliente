import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Iworker } from '../../interfaces/worker.interface';
import { WorkerService } from '../../services/worker.service';

@Component({
  imports: [],
  selector: 'app-worker-list',
  styleUrl: './worker-list.components.css',
  templateUrl: './worker-list.components.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class WorkerListComponents {
  protected arrayWorkers: Iworker[];
  private workerService = inject(WorkerService);

  constructor() {
    this.arrayWorkers = this.workerService.getAllWorkers();
  }

  deleteAllWorkers(): void {
    this.workerService.removeAllWorkers();
    console.log(this.arrayWorkers);
  }
}
