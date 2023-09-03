import { BadRequestException, forwardRef, Inject, Injectable, Logger } from '@nestjs/common';
import {UserService } from '@/services';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import * as bcrypt from 'bcrypt';
import { LoginRequestDto, RegisterRequestDto, } from '@/dto';
import { User } from '../user/user.model';
import { MailerService } from '@nestjs-modules/mailer';


@Injectable()
export default class AuthService {
  constructor(
    public usersService: UserService,
    public jwtService: JwtService,
    public readonly mailerService: MailerService,
  ) { }

  static saltRounds = 10;

  async validateUser(
    email: string,
    password: string,
  ): Promise<{ validated: boolean; user: User }> {
    const user = await this.usersService.findOneByEmail(email.toLowerCase(), {
      exclude: ['starxPrivateKey', 'starxPrivateKeyIv'],
    });
    if (!user) {
      throw new BadRequestException('Invalid credentials!');
    }
    if (user.dateConfirmed) {
      if (user) {
        return {
          validated: await bcrypt.compare(password, user.password),
          user,
        };
      }
    } else {
      throw new BadRequestException('Please confirm your email address!');
    }
    return { validated: false, user };
  }

  async login(
    email: string,
    password: string,
  ): Promise<{ accessToken: string } | false> {
    const validate = await this.validateUser(email, password);
    if (validate.validated) {
      
      const id = validate.user.id
      const payload = { id };
      return {
        accessToken: this.jwtService.sign(payload, {
          secret: jwtConstants.UserSecret,
        })
      };
    }
    return false;
  }

  async createToken(
    id: number,
  ): Promise<{ accessToken: string } | false> {
    console.log("create token")
    const twoFa = true;
    const payload = { id, twoFa };
    return {
      accessToken: this.jwtService.sign(payload, {
        secret: jwtConstants.UserSecret,
      })
    };
  }

  // async login(
  //   email: string,
  //   password: string,
  //   optionValidate: boolean
  // ): Promise<{ accessToken: string } | false> {
  //   const validate = await this.validateUser(email, password);
  //   if (validate.validated) {
  //     const id = validate.user.id
  //     const payload = { email, id: id };
  //     if (optionValidate) {
  //       return {
  //         accessToken: this.jwtService.sign(payload, {
  //           secret: jwtConstants.User2fa,
  //         }),
  //       };
  //     } else {
  //       return {
  //         accessToken: this.jwtService.sign(payload, {
  //           secret: jwtConstants.UserSecret,
  //         }),
  //       };
  //     }


  //   }
  //   return false;
  // }





  // async checkUserTwoFa(id: Number): Promise<string> {
  //   const user = await this.usersService.findOneById(Number(id))
  //   if (user.twoFaSecret) {
  //     return user.twoFaSecret
  //   } else {
  //     const secret = authenticator.generateSecret();
  //     return secret
  //   }
  // }

  // async checkAuthenticator(body: LoginRequestDto): Promise<boolean> {
  //   const user = await this.usersService.findOneByEmail(
  //     body.email.toLowerCase(),
  //     {
  //       exclude: ['password', 'pin', 'resetPassword'],
  //     })
  //   if (!user) {
  //     return false
  //   } else {
  //     if (user.twoFaSecret) {
  //       return true
  //     } else {
  //       return false
  //     }
  //   }
  // }

  // async checkAuthenticatorEmail(body: LoginRequestDto): Promise<boolean> {
  //   const user = await this.usersService.findOneByEmail(
  //     body.email.toLowerCase(),
  //     {
  //       exclude: ['password', 'pin', 'resetPassword'],
  //     })
  //   // const check = authenticator.check(body.token, user.twoFaSecret)
  //   // console.log(check)
  //   if (!user) {
  //     return false
  //   } else {
  //     if (user.twoFaEmail) {
  //       return true
  //     } else {
  //       return false
  //     }
  //   }
  // }

  // async validateLoginUserTwoFa(body: Login2fa, id: number): Promise<{} | false> {
  //   const user = await this.usersService.findById(id)
  //   const check = authenticator.check(body.token, user.twoFaSecret)
  //   if (check) {
  //     const email = user.email
  //     const id = user.id
  //     const payload = { email, id: id };
  //     return {
  //       accessToken: this.jwtService.sign(payload, {
  //         secret: jwtConstants.UserSecret,
  //       }),
  //     };
  //   }

  //   if (!check) {
  //     return false
  //   } else {
  //     return true
  //   }
  // }

  // async generatedPinTwoFaEmail(id: number): Promise<boolean> {
  //   const user = await this.usersService.findById(
  //     id)
  //   const pin = Math.floor(100000 + Math.random() * 900000)
  //   const salt = bcrypt.genSaltSync(AuthService.saltRounds);
  //   const hash = bcrypt.hashSync(String(pin), salt);
  //   console.log(user)
  //   console.log(hash)

  //   await user.update({ twoFaEmail: hash });

  //   if (!user) {
  //     return false
  //   } else {
  //     if (user.twoFaEmail) {
  //       //sending email
  //       this.mailerService
  //         .sendMail({
  //           to: user.email,
  //           from: process.env.SMPT_NOREPLY,
  //           subject: 'Please verify your login',
  //           template: '2fa-email-verify',
  //           context: {
  //             // Data to be sent to template engine.
  //             user: user,
  //             pin: pin,
  //           },
  //         })
  //         .catch((err) => Logger.error(err, 'emailError'));
  //       return true
  //     } else {
  //       return false
  //     }
  //   }
  // }

  // async validateLoginUserTwoFaEmail(token: String, id: number): Promise<boolean | {}> {
  //   const user = await this.usersService.findById(id)
  //   if (user) {
  //     const validated = await bcrypt.compare(token, user.twoFaEmail)
  //     if (validated) {
  //       const email = user.email
  //       const id = user.id
  //       const payload = { email, id: id };
  //       return {
  //         accessToken: this.jwtService.sign(payload, {
  //           secret: jwtConstants.UserSecret,
  //         })
  //       }
  //     } else {
  //       false
  //     }

  //   } else {
  //     false
  //   }
  // }

  // async registerUserTwoFa(body: AuthValidateUser, id: number): Promise<boolean> {
  //   // console.log(body.twoFaSecret, body.token, id)
  //   const check = authenticator.check(body.token, body.twoFaSecret)
  //   console.log(check)
  //   if (!check) {
  //     return false
  //   } else {
  //     const activated = await this.activateUser2fa(body.twoFaSecret, id)
  //     if (activated) {
  //       return true
  //     } else {
  //       return false;
  //     }
  //   }

  // }

  // async activateUser2fa(twoFaSecret: String, id: number): Promise<boolean> {
  //   console.log("begin activated")
  //   const user = await this.usersService.findById(id)
  //   console.log(user)
  //   await user.update({ twoFaSecret: twoFaSecret });
  //   return true;
  // }

  // async registerUser2FaEmail(body: AuthActivated2faUser, id: number): Promise<boolean> {
  //   const user = await this.usersService.findById(id)
  //   if (!user) {
  //     return false
  //   } else {
  //     const compare = await bcrypt.compare(body.pin, body.hash)
  //     if (compare) {
  //       await user.update({ twoFaEmail: body.hash });
  //       return true
  //     } else {
  //       return false;
  //     }
  //   }
  // }

  // async requestUser2faEmail(id: number): Promise<boolean | String> {
  //   const user = await this.usersService.findById(
  //     id)
  //   const pin = Math.floor(100000 + Math.random() * 900000)
  //   const salt = bcrypt.genSaltSync(AuthService.saltRounds);
  //   const hash = bcrypt.hashSync(String(pin), salt);
  //   if (!user) {
  //     return false
  //   } else {
  //     if (user.twoFaEmail) {
  //       return "Already active"
  //     } else {
  //       //sending email
  //       this.mailerService
  //         .sendMail({
  //           to: user.email,
  //           from: process.env.SMPT_NOREPLY,
  //           subject: 'Please verify your login',
  //           template: '2fa-email-verify',
  //           context: {
  //             // Data to be sent to template engine.
  //             user: user,
  //             pin: pin,
  //           },
  //         })
  //         .catch((err) => Logger.error(err, 'emailError'));
  //       return hash
  //     }
  //   }
  // }


  async register(
    param: RegisterRequestDto,
    autoConfirm = true,
  ): Promise<User | false | String> {
    const user = await this.usersService.findOneByEmail(
      param.email.toLowerCase(),
      {
        exclude: ['password'],
      },
    );

    if (user) {
      return "Email Already Exist";
    } else {
      const salt = bcrypt.genSaltSync(AuthService.saltRounds);
      const hash = bcrypt.hashSync(param.password, salt);
      const user = await this.usersService.create(
        {
          name: param.name,
          email: param.email.toLowerCase(),
          password: hash,
          address: param.address
        }
      );
      delete user.password;
      return user;
    }
  }

  async confirm(id: string): Promise<{ status: boolean; message: string }> {
    const user = await this.usersService.findByConfirmationId(id);
    if (!user) {
      return { status: false, message: 'Invalid confirmation ID' };
    } else {
      if (!user.dateConfirmed) {
        await user.update({ dateConfirmed: new Date() });
        return {
          status: true,
          message: 'Your email address has been confirmed',
        };
      } else {
      }
      return {
        status: false,
        message: 'Your email address was already confirmed',
      };
    }
  }
}
