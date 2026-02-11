const { Module } = require('@nestjs/common');
const { ConfigModule, ConfigService } = require('@nestjs/config');
const { MongooseModule } = require('@nestjs/mongoose');
const { AppController } = require('./app.controller');
const { AppService } = require('./app.service');
const { ItemsModule } = require('./items/items.module');
const { UsersModule } = require('./users/users.module');

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ItemsModule,
    UsersModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config) => ({
        uri: config.get('MONGO_URI'),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
class AppModule {}

module.exports = { AppModule };