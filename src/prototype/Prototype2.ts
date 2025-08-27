// interfaz Prototype genérica
interface Prototype<T> {
  clone(): T;
}

// clase base Task
export abstract class Task implements Prototype<Task> {
  constructor(
    public name: string,
    public priority: number,
    public params: Record<string, unknown>,
    public strategia: string
  ) {}

  abstract clone(): Task;

  toString(): string {
    return `Tarea: ${this.name} Parámetros: ${JSON.stringify(
      this.params,
      null,
      2
    )} Estrategia: ${this.strategia} [${this.priority}] ${this.name}`;
  }
}

// tarea específica: Email
export class EmailTask extends Task {
  constructor(
    name: string,
    priority: number,
    params: Record<string, unknown>,
    strategia: string,
    // public recipient: string
  ) {
    super(name, priority, params, strategia);
  }

  clone(): EmailTask {
    return new EmailTask(
      this.name,
      this.priority,
      { ...this.params },
      this.strategia
    );
  }
}

// tarea específica: Recordatorio
export class ReminderTask extends Task {
  constructor(
    name: string,
    priority: number,
    public params: Record<string, unknown>,
    strategia: string,
    public date: Date
  ) {
    super(name, priority, params, strategia);
  }
  clone(): ReminderTask {
    return new ReminderTask(
      this.name,
      this.priority,
      { ...this.params },
      this.strategia,
      new Date(this.date)
    );
  }
}

// tarea específica: Post en red social
export class PostTask extends Task {
  constructor(
    name: string,
    priority: number,
    params: Record<string, unknown>,
    strategia: string,
    public content: string
  ) {
    super(name, priority, params, strategia);
  }

  clone(): PostTask {
    return new PostTask(
      this.name,
      this.priority,
      { ...this.params },
      this.strategia,
      this.content
    );
  }
}

// lista de tareas clonables
export class TaskList implements Prototype<TaskList> {
  private tasks: Task[] = [];

  addTask(task: Task) {
    this.tasks.push(task);
  }
  getTasks(): Task[] {
    return this.tasks;
  }

  clone(): TaskList {
    const newList = new TaskList();
    this.tasks.forEach((task) => newList.addTask(task.clone())); // clona cada objeto internamente
    return newList;
  }

  showAll() {
    this.tasks.forEach((t) => console.log(t.toString()));
  }
}
