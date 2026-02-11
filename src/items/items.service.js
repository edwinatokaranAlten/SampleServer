const { Injectable } = require('@nestjs/common');
const { InjectModel } = require('@nestjs/mongoose');

@Injectable()
class ItemsService {
  constructor(@InjectModel('Item') itemModel) {
    this.itemModel = itemModel;
  }

  create(dto) {
    return this.itemModel.create(dto);
  }

  findAll() {
    return this.itemModel.find().sort({ createdAt: -1 }).exec();
  }

  findOne(id) {
    return this.itemModel.findById(id).exec();
  }

  update(id, dto) {
    return this.itemModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }

  remove(id) {
    return this.itemModel.findByIdAndDelete(id).exec();
  }
}

module.exports = { ItemsService };