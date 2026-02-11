const { Body, Controller, Get, Param, Post, NotFoundException, Inject } = require('@nestjs/common');
const { UsersService } = require('./users.service');
const { CreateUserDto } = require('./dto/create-user.dto');

@Controller('users')
class UsersController {
  constructor(@Inject(UsersService) usersService) {
    this.usersService = usersService;
  }

  @Post()
  async create(@Body() body) {
    // body is validated/stripped by ValidationPipe
    return this.usersService.create(body);
  }

  @Get(':firstname')
  async findOne(@Param('firstname') firstname) {
    const user = await this.usersService.findOne(firstname);
    if (!user) throw new NotFoundException('Not found');
    return user;
  }

}

module.exports = { UsersController };
