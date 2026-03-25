import { Module } from '@nestjs/common';
import { AuthService } from './services/auth/auth.service';
import { FirebaseModule } from './firebase/firebase.module';

@Module({
  providers: [AuthService],
  exports: [AuthService],
  imports: [FirebaseModule],
})
export class AuthModule {}
