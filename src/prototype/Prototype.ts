// El patrón Prototype permite crear nuevos objetos copiando otros ya existentes, en lugar de instanciarlos desde cero.

/*
Ideal cuando:
  * La creación del objeto es costosa o compleja.
  * Quieres duplicar un estado exacto, modificando solo algunas partes.
  * Necesitas clonar estructuras sin saber exactamente su tipo concreto.
  * Utiliza el patrón Prototype cuando tu código no deba depender de las clases concretas de objetos que necesites copiar.
  * Utiliza el patrón cuando quieras reducir la cantidad de subclases que solo se diferencian en la forma en que inicializan sus respectivos objetos. Puede ser que alguien haya creado estas subclases para poder crear objetos con una configuración específica.
  
Pros: 
*/

/*
  PROTOTYPE.  es un patrón de creación (como Factory, Builder, Singleton). Sirve para clonar objetos existentes en lugar de crealos desde cero.

  La idea es: 
    * Tenés un objeto base (un prototipo).
    * En vez de construir manualmente un objeto nuevo con la misma configuración, lo clonás.
    * Esto ahora recursos y asegura que la copia tiene la misma estructura/configuración.
*/

// interfaz base
interface Prototype<T> {
  clone(): T
}

// clase concreta para el prototipo
export class Documento implements Prototype<Documento> {
  constructor(
    public titulo: string,
    public contenido: string[],
    public metadatos: {autor: string}
  ) {}

  clone(): Documento {
    return new Documento(
      this.titulo,
      [...this.contenido],
      {...this.metadatos}
    )
  }
}