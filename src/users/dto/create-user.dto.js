const { IsString, IsEmail, IsOptional, IsBoolean } = require('class-validator');

class CreateUserDto {
  @IsString()
  first_name;

  @IsString()
  last_name;

  @IsEmail()
  email;

  @IsOptional()
  @IsBoolean()
  admin;
}

module.exports = { CreateUserDto };
