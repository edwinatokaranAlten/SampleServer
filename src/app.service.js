const { Injectable } = require('@nestjs/common');

@Injectable()
class AppService {
  getHello() {
    return 'OK';
  }
}

module.exports = { AppService };
