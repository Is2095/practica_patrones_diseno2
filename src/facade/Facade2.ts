export class FileReader {
  read(path: string): string {
    console.log(`Leyendo archivo en: ${path}`);
    return "contenido del archivo";
  }
}

export class FileWriter {
  write(path: string, data: string): void {
    console.log(`Guardando archivo en: ${path} con contenido: ${data}`);
  }
}

export class FileCompressor {
  compress(data: string): string {
    console.log("Comprimiendo archivo... ");
    return `compressed(${data})`;
  }
}

export class FileEncryptor {
  encrypt(data: string): string {
    console.log("Encriptando archivo... ");
    return `encrypted(${data})`;
  }
}

// FACADE

export class FileFacade {
  private reader = new FileReader();
  private writer = new FileWriter();
  private compressor = new FileCompressor();
  private encryptor = new FileEncryptor();

  // método simplificado
  saveSecureFile(inputPath: string, outputPath: string) {
    const content = this.reader.read(inputPath);
    const compressed = this.compressor.compress(content);
    const encrypted = this.encryptor.encrypt(compressed);
    this.writer.write(outputPath, encrypted);

    console.log("Archivo guardado de forma segura. ");
  }
}
