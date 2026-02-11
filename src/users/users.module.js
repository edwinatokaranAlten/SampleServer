const { Module } = require('@nestjs/common');
const { MongooseModule } = require('@nestjs/mongoose');
const { UsersController } = require('./users.controller');
const { UsersService } = require('./users.service');
const { Users, UsersSchema } = require('./users.schema');

@Module({
  imports: [MongooseModule.forFeature([{ name: Users.name, schema: UsersSchema }])],
  controllers: [UsersController],
  providers: [UsersService],
})
class UsersModule {}

module.exports = { UsersModule };
