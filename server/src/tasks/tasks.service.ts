import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  private readonly tasks = [
    { id: 1, title: 'Прочитать код', done: true },
    { id: 2, title: 'Запустить компонент', done: false },
    { id: 3, title: 'Проверить JSON', done: false },
  ];
  findAll() {
    return this.tasks;
  }
}
