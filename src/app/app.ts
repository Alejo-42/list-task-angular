import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms';
import { TareasService } from './services/tareas.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  taskList: string[] = []
  newTask: string = '';

  private _tareasServices = inject(TareasService);

  ngOnInit(): void {
    this.taskList = this._tareasServices.getTasks();
  }
  
  addTask(){
    if(this.newTask.trim().length === 0) return
    this._tareasServices.addTask(this.newTask);
    this.newTask = '';
    this.taskList = this._tareasServices.getTasks();
  }

  deleteTask(index: number){
    this._tareasServices.deleteTask(index);
    this.taskList = this._tareasServices.getTasks();
  }
}
