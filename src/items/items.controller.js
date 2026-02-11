const { Body, Controller, Delete, Get, Param, Patch, Post, NotFoundException, Inject } =
  require('@nestjs/common');
const { ItemsService } = require('./items.service');

@Controller('items')
class ItemsController {
  constructor(@Inject(ItemsService) itemsService) {
    this.itemsService = itemsService;
  }

  @Post()
  async create(@Body() body) {
    return this.itemsService.create({ name: body.name, done: !!body.done });
  }

  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id) {
    const item = await this.itemsService.findOne(id);
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  @Patch(':id')
  async update(@Param('id') id, @Body() body) {
    const item = await this.itemsService.update(id, body);
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  @Delete(':id')
  async remove(@Param('id') id) {
    const item = await this.itemsService.remove(id);
    if (!item) throw new NotFoundException('Not found');
    return { deleted: true };
  }
}

module.exports = { ItemsController };
