import * as fs from "fs";

// Componente base
export interface Logger {
  log(message: string): void;
}

// Implementación concreta
export class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[Console] ${message}`);
  }
}

// Decorador base
export abstract class LoggerDecorator implements Logger {
  protected wrappee: Logger;

  constructor(logger: Logger) {
    this.wrappee = logger;
  }

  log(message: string): void {
    this.wrappee.log(message);
  }
}

// Decorador concreto: guardar en archivo
export class FileLoggerDecorator extends LoggerDecorator {
  private filePath: string;
  constructor(logger: Logger, filePath: string) {
    super(logger);
    this.filePath = filePath;
  }

  log(message: string): void {
    super.log(message); // primero delega al logger anterior
    fs.appendFileSync(this.filePath, `[File] ${message}\n`);
  }
}

// Decorador concreto: guardar en "base de datos" (simulación)
export class DatabaseLoggerDecorator extends LoggerDecorator {
  private db: string[] = []; // simulamos una tabla

  log(message: string): void {
    super.log(message);
    this.db.push(`[DB] ${message}`);
    console.log("guardando en DB: ", this.db);
  }
}

// Decorador concreto: formato JSON
export class JsonFormatLogerDecorator extends LoggerDecorator {
  log(message: string): void {
      const formatted = JSON.stringify({timeStamp: new Date(), message})
      super.log(formatted)
  }
}
