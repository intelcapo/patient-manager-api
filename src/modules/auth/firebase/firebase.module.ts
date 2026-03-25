import { Global, Module, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

@Global()
@Module({})
export class FirebaseModule implements OnModuleInit {
  /**
   *
   */
  constructor(private configService: ConfigService) {}

  onModuleInit() {
    //Este metodo arranca apenas se ejecuta el modulo
    if (admin.apps.length === 0) {
      const firebaseConfig = this.configService.get('firebase');
      // DEPURA AQUÍ: Esto te dirá si la llave tiene el formato correcto
      if (
        !firebaseConfig.privateKey ||
        !firebaseConfig.privateKey.includes('BEGIN PRIVATE KEY')
      ) {
        console.error(
          '❌ ERROR: La llave privada no tiene el formato PEM correcto.',
        );
      }

      const privateKeyFormated = this.formatPrivateKey(
        firebaseConfig.privateKey,
      );
      if (!privateKeyFormated) return;

      try {
        admin.initializeApp({
          credential: admin.credential.cert({
            projectId: firebaseConfig.projectId,
            clientEmail: firebaseConfig.clientEmail,
            privateKey: privateKeyFormated,
          }),
        });

        console.log(
          '🔥 Firebase Admin inicializado correctamente desde el Módulo',
        );
      } catch (error) {
        console.error(
          '💥 Error detallado al inicializar Firebase:',
          error.message,
        );
        // Si falla, el proceso se detendrá aquí con una explicación clara
        process.exit(1);
      }
    }
  }

  formatPrivateKey = (key: string | undefined): string | undefined => {
    if (!key) return undefined;

    return key
      .replace(/\\n/gm, '\n') // Convierte \n de texto a saltos de línea reales
      .replace(/^["']|["']$/g, '') // Elimina comillas al inicio o al final si existen
      .trim(); // Elimina espacios o saltos de línea accidentales al inicio/final
  };
}
