const { Module } = require('@nestjs/common');
const { MongooseModule } = require('@nestjs/mongoose');
const { ItemsController } = require('./items.controller');
const { ItemsService } = require('./items.service');
const { Item, ItemSchema } = require('./item.schema');

@Module({
  imports: [MongooseModule.forFeature([{ name: Item.name, schema: ItemSchema }])],
  controllers: [ItemsController],
  providers: [ItemsService],
})
class ItemsModule {}

module.exports = { ItemsModule };