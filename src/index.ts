/*
// ejemplo 1
import { Documento } from "./prototype/Prototype";

const original = new Documento("informe", ["intro", "cuerpo", "conclusión"], {
  autor: "camilo",
});

const copia = original.clone();

copia.titulo = "informe copia";
copia.metadatos.autor = "juan";

console.log("[original]: ", original);
console.log("[copia]: ", copia);
*/

import { ConsoleLogger, DatabaseLoggerDecorator, FileLoggerDecorator, JsonFormatLogerDecorator, Logger } from "./decorator/Decorator2";

// import {
//   HomeTheaterFacade,
//   Lights,
//   Porjector,
//   SoundSystem,
//   TV,
// } from "./facade/Facade";
// import {
//   EmailNotifier,
//   Notifier,
//   SlackDecorator,
//   SMSDecorator,
// } from "./decorator/Decorator";
// import { FileFacade } from "./facade/Facade2";

/* 
// ejemplo 2
import {
  EmailTask,
  PostTask,
  ReminderTask,
  TaskList,
} from "./prototype/Prototype2";

const originalList = new TaskList();

originalList.addTask(
  new EmailTask(
    "responder oferta laboral",
    1,
    { destinatario: "reclutamiento@gmail.com", asunto: "envío CV" },
    "inmediato"
  )
);
originalList.addTask(
  new ReminderTask(
    "Reunión con equipo backend",
    2,
    {asunto: "seguridad en el backend"},
    "programada",
    new Date("2025-08-21")
  )
);
originalList.addTask(
  new PostTask("Publicar artículo en Linkedin", 3, {redSocial: "Linkedin"}, "condicional", "Prototype en TypeScript")
);

console.log(" - Lista Original - ");
originalList.showAll();

const cloneList = originalList.clone();

console.log(" * Lista Clonada: * ");
cloneList.showAll();

(cloneList.getTasks()[0] as EmailTask).params.destinatario =
  "otrocorreoCLONADO@.gmail.com";

console.log("Después de modificar el clon: ------");

console.log("ORIGINAL: **** ");
originalList.showAll();
console.log("CLONE: **** ");
cloneList.showAll();
*/

// FACADE
/*
// creamos subsistemas
const tv = new TV();
const sound = new SoundSystem();
const projector = new Porjector();
const lights = new Lights();

// pasamos los subsistemas al Facade
const homeTheater = new HomeTheaterFacade(tv, sound, projector, lights);

// cliente lo usa con una interfaz simple
homeTheater.watchMovie();
console.log("esperando se termine la peli");

homeTheater.endMovie();
*/

/*

// Ejemplo 2 FACADE
const fileFacade = new FileFacade()

fileFacade.saveSecureFile("documento.txt", "documento_seguro.txt")
*/

// DECORATOR

/*
// Cliente usa Email por defecto
let notifier: Notifier = new EmailNotifier();

// Se agrega decoradores dinámicamente
notifier = new SMSDecorator(notifier);
notifier = new SlackDecorator(notifier);

// Envío el mensaje con todos los canales
notifier.send("Hola equipo, mañana reunión a las 10AM")
*/

// Ejemplo 2 DECORATOR

// Looger base: consola
let logger: Logger = new ConsoleLogger();

//lo decoro con distintos comportamientos dinámicos
logger = new JsonFormatLogerDecorator(logger) // aplica formato JSON
logger = new FileLoggerDecorator(logger, "logs.txt") // también guarda en archivo
logger = new DatabaseLoggerDecorator(logger) // también guarda en DB

// Uso del logger
logger.log("Usuario Pepe inició sesión: ")
logger.log("Se creó un nuevo pedido #1234 ")