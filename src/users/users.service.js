const { Injectable } = require('@nestjs/common');
const { InjectModel } = require('@nestjs/mongoose');

@Injectable()
class UsersService {
  constructor(@InjectModel('Users') usersModel) {
    this.usersModel = usersModel;
  }

  create(dto) {
    return this.usersModel.create(dto);
  }

  findOne(first_name) {
    return this.usersModel.findOne({ first_name }).exec();
  }

}

module.exports = { UsersService };
