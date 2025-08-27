// El patrón Facade proporciona una interfazunificada y simplicada para acceder a un conjunto complejode subsistemas o clases.

/* 
   * Un sistema tiene muchas clases o capas internas, difíciles de usar directamente.
   * Quieres ofrecer a los clientes una API más amigable o más orientada al caso de uso.
   * Quieres desacoplar el código cliente de la implementación interna.
   
  La Facade no reemplaza las clases internas, solo las esconde detrás de una interfaz más clara.

  Ideal cuando: 
    - Utiliza el patrón Facade cuando necesites una interfaz limitada pero directa a un subsistema complejo.
    - Utiliza el patrón Facade cuando quieras estructurar un subsistema en capas.

  Pros: Oculta la complejidad interna, Simplifica la interfaz para el usuario, Favorece el principio de menor conocimiento, Facilita mantenimiento y pruebas.

  Contras: Puede esconder demasiado y limitar el control, Facade mal diseñada puede volverse rígida, Puede generar duplicación si no se reutiliza bien, No reemplaza buen diseño interno.
*/

export class TV {
  on() {
    console.log("TV encendida.");
  }
  off() {
    console.log("TV apagada.");
  }
}
export class SoundSystem {
  on() {
    console.log("Sistema de sonido encendido.");
  }
  off() {
    console.log("Sistema de sonido apagado.");
  }
}
export class Porjector {
  on() {
    console.log("Proyector encendido.");
  }
  off() {
    console.log("Proyector apagado.");
  }
}
export class Lights {
  dim(level: number) {
    console.log(`Luces al ${level}%`);
  }
}

// Facade
export class HomeTheaterFacade {
  private tv: TV;
  private sound: SoundSystem;
  private projector: Porjector;
  private lights: Lights;

  constructor(
    tv: TV,
    sound: SoundSystem,
    projector: Porjector,
    lights: Lights
  ) {
    this.tv = tv;
    this.sound = sound;
    this.projector = projector;
    this.lights = lights;
  }

  watchMovie(): void {
    console.log("Preparando el cine en casa... ");
    this.lights.dim(10);
    this.tv.on();
    this.projector.on();
    this.sound.on();
    console.log("A disfrutar la peli");
  }

  endMovie(): void {
    console.log("Cerrando el cine en casa... ");
    this.tv.off();
    this.projector.off();
    this.sound.off();
    this.lights.dim(100);
  }
}
