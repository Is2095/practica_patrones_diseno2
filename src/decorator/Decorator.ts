/*
DECORATOR
Permite agregar funcionalidades a un objeto de forma dinámica, sin modificar su estructura ni crear subclases nuevas.

Es útil cuando: 
  * Quieres extender el comportamiento de objetos sin tocar su código.
  * Hay muchas combinaciones posibles de funcionalidades.
  * Se necesita una alternativa flexible a la herencia múltiple.

Ideal cuando: 
  * Utiliza este patrón cuando necesites asignar funcionalidades adicionales a objetos durante el tiempo de ejecución sin descomponer el código que utiliza esos objetos.
  * Utiliza el patrón cuando resulte extraño o no sea posible extender el comportamiento de un objeto utilizando la herencia.
  
En lugar de extender una clase con herencia, la envolvés con otra que agrega comportamiento.

Pros: Agrega funcionalidades sin modificar el código original, Gran flexibilidad: combinaciones dinámicas, Evita clases hijas innecesarias, Respeta el principio abierto/cerrado.

Contras: Puede ser más complejo que heredar, Difícil de mantener si hay muchos decoradores, Orden de los decoradores puede afectar el resultado, Puede aumentar el número de objetos en memoria.

*/
/*
  Decorator permite añadir responsabilidades o comportamientos adicionales a un objeto en tiempo de ejecución, sin modificar su clase original.

  * Se basa en composición, no en herencia.
  * Es muy útil cuando quieres extender funcionalidades dinámicamente.
  * Piensa en él como si fueras envolviendo un objeto con capas extra (como ponerle filtros a una foto)
*/

export interface Notifier {
  send(message: string): void;
}

// implementación básica
export class EmailNotifier implements Notifier {
  send(message: string): void {
    console.log(`Enviando email: ${message}`);
  }
}

// Decorador base
export abstract class NotifierDecorator implements Notifier {
  protected wrappee: Notifier;

  constructor(notifier: Notifier) {
    this.wrappee = notifier;
  }

  send(message: string): void {
    this.wrappee.send(message); // delega al objeto envuelto
  }
}

// Decorador concreto: SMS
export class SMSDecorator extends NotifierDecorator {
  send(message: string): void {
    super.send(message); //llama al anterior
    console.log(`enviando SMS: ${message}`);
  }
}

// Decorador concreto: Slack
export class SlackDecorator extends NotifierDecorator {
  send(message: string): void {
    super.send(message); // llama al anterior
    console.log(`Enviando mensaje en Slack: ${message}`);
  }
}
