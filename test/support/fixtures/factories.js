// Geradores de massa de dados reutilizaveis. Complementa (nao substitui)
// test/data/*.json: o JSON continua sendo a fonte para casos fixos que
// exigem uma mensagem de erro especifica esperada; as factories cobrem
// dados validos aleatorios/em lote, onde o valor exato nao importa.

class UserFactory {
  static createValid() {
    return {
      email: 'teste.qa@gmail.com',
      password: 'Teste@123',
    };
  }

  static createRandom() {
    const timestamp = Date.now();
    return {
      email: `user${timestamp}@teste.com`,
      password: `Senha${timestamp}@123`,
    };
  }

  static createBatch(count = 5) {
    const users = [];
    for (let i = 0; i < count; i++) {
      users.push(this.createRandom());
    }
    return users;
  }
}

class FormFactory {
  static createValidForm() {
    return {
      name: 'John Doe',
      email: 'john@test.com',
      message: 'Test message',
    };
  }

  static createFormWithRandomData() {
    return {
      name: `User_${Math.random()}`,
      email: `user${Date.now()}@test.com`,
      message: `Message ${Date.now()}`,
    };
  }
}

module.exports = { UserFactory, FormFactory };
