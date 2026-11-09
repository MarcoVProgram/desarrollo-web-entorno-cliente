import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Iworker } from '../../interfaces/worker.interface';
import { WorkerService } from '../../services/worker.service';

@Component({
  imports: [FormsModule],
  selector: 'app-formulario',
  styleUrl: './formulario.component.css',
  templateUrl: './formulario.component.html',
})
export class FormularioComponent {

  private workerServices = inject(WorkerService)

  getDataForm(form: NgForm): void {
    let trabajador: Iworker = form.value as Iworker;
    this.workerServices.addWorker(trabajador);
    form.resetForm();
  }
}
