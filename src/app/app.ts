import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TodoList } from './components/todo-list/todo-list';
import { TasksService } from './services/task.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, TodoList],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  private taskService = inject(TasksService);

  protected title = 'Todo List';

  tasks = toSignal(this.taskService.getTasks());
}