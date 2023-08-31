import { ApiProperty } from '@nestjs/swagger';

export class ValidationsErrorData {
  @ApiProperty({ example: 'Please enter a valid email' })
  message: string;

  @ApiProperty({ example: 'email' })
  field: string;
}

export class ValidationsError {
  @ApiProperty({ type: [ValidationsErrorData] })
  validationErrors: Array<ValidationsErrorData>;
}

export default class ValidatorError {
  @ApiProperty({ example: 422 })
  statusCode = 422;

  @ApiProperty({ example: 'User validation failed' })
  message: string;

  @ApiProperty()
  errors: ValidationsError;
}
