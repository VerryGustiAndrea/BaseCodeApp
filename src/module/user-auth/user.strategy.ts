import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';

import { jwtConstants } from './constants';
import { UserService } from '@/services';
import * as moment from 'moment';
import { check } from 'prettier';

@Injectable()
export class UserStrategy extends PassportStrategy(Strategy, 'user') {
  constructor(private userService: UserService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.UserSecret,
    });
  }

  async validate(payload: any) {
    // Logger.log(payload, 'payload');
    const checkUser = await this.userService.findByIdUser(
      payload.id, {
      exclude: [
        'password'
      ],
    },
    );
    if (checkUser) {
      return checkUser;
    }
    throw new UnauthorizedException();
  }
}
