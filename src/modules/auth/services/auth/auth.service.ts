import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  async verifyFirebaseToken(token: string) {
    try {
      //Esta funcion valida si el tocken es valido en los servidores de goodle
      this.logger.log('Verificando token con Firebase...');
      const decodedToken = await admin.auth().verifyIdToken(token);
      this.logger.log(`✅ Token válido para el usuario: ${decodedToken.email}`);

      return {
        uid: decodedToken.uid,
        email: decodedToken.email,
      };
    } catch (error: any) {
      this.logger.error(`❌ Error de Firebase: ${error.message}`);
      throw new UnauthorizedException('Invalid token from origin');
    }
  }
}
