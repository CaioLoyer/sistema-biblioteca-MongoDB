const { getDatabase, proximoId } = require("../db/MongoClient.js");
const { tratarErro } = require("../errors/ErroHandler.js");

class Livro {
  constructor() {
    this.colecao = getDatabase("biblioteca").collection("livros");
  }

  async cadastrarLivro(livro) {
    try {
      const _id = await proximoId("livros");
      const resultado = await this.colecao.insertOne({ ...livro, _id });
      return resultado;
    } catch (error) {
      tratarErro("cadastrarLivro", error);
    }
  }

  async buscarTodos() {
    try {
      const livros = await this.colecao.find({}).toArray();
      return livros;
    } catch (error) {
      tratarErro("buscarTodos", error);
    }
  }

  async buscarPorId(id) {
    try {
      const livro = await this.colecao.findOne({ _id: parseInt(id) });
      return livro;
    } catch (error) {
      tratarErro("buscarPorId", error);
    }
  }

  async atualizarLivro(id, dados) {
    try {
      const resultado = await this.colecao.updateOne(
        { _id: parseInt(id) },
        { $set: dados }
      );
      return resultado;
    } catch (error) {
      tratarErro("atualizarLivro", error);
    }
  }

  async removerLivro(id) {
    try {
      const resultado = await this.colecao.deleteOne({ _id: parseInt(id) });
      return resultado;
    } catch (error) {
      tratarErro("removerLivro", error);
    }
  }
}

module.exports = Livro;