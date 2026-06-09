import { Component, inject, OnInit, signal, Input, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatRippleModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
// removed invalid import of `input` from rxjs-interop

import { Task } from '../../models/task.model';
import { TasksService } from '../../services/task.service';

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [CommonModule, MatListModule, MatRippleModule, MatCardModule],
    templateUrl: './todo-list.html',
    styleUrls: ['./todo-list.scss'],
})
export class TodoList {
    tasks = input<Task[]>();

    service = inject(TasksService);

    constructor() {}
}
