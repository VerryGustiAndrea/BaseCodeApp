import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from '@/services';
import { UserModule } from '@/modules';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { UserStrategy } from './user.strategy';

@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.UserSecret,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [AuthService, UserStrategy],
  exports: [AuthService],
})
export default class AuthModule { }
