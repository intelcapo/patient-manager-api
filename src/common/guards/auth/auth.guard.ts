import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from 'src/modules/auth/services/auth/auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  /**
   *
   */
  constructor(private authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    //esta funcion nos permite si dar acceso o no a los datos

    const request = context.switchToHttp().getRequest();

    //1. Extraemos el header de authorizacion
    const authHeader = request.headers.authorization || '';

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Invalid Token');
    }

    //2. Extraemos el token sin el Bearer
    const token = authHeader.split(' ')[1];

    //Validamos el token y obtenemos el usuario
    const user = await this.authService.verifyFirebaseToken(token);
    //Una vez obtenido el usuario lo ponemos en la peticion original
    request.user = user;
    return true;
  }
}
