const { getDatabase, proximoId } = require("../db/MongoClient.js");
const { tratarErro } = require("../errors/ErroHandler.js");

class Emprestimo {
  constructor() {
    this.colecao = getDatabase("biblioteca").collection("emprestimos");
  }

  async registrarEmprestimo(emprestimo) {
    try {
      const _id = await proximoId("emprestimos");
      const resultado = await this.colecao.insertOne({ ...emprestimo, _id });
      return resultado;
    } catch (error) {
      tratarErro("registrarEmprestimo", error);
    }
  }

  async buscarTodos() {
    try {
      const emprestimos = await this.colecao.find({}).toArray();
      return emprestimos;
    } catch (error) {
      tratarErro("buscarTodos", error);
    }
  }

  async buscarPorId(id) {
    try {
      const emprestimo = await this.colecao.findOne({ _id: parseInt(id) });
      return emprestimo;
    } catch (error) {
      tratarErro("buscarPorId", error);
    }
  }

  async buscarPorUsuario(nomeUsuario) {
    try {
      const emprestimos = await this.colecao.find({ nomeUsuario }).toArray();
      return emprestimos;
    } catch (error) {
      tratarErro("buscarPorUsuario", error);
    }
  }

  async devolverLivro(id) {
    try {
      const resultado = await this.colecao.updateOne(
        { _id: parseInt(id) },
        { $set: { status: "devolvido", dataDevolucao: new Date() } }
      );
      return resultado;
    } catch (error) {
      tratarErro("devolverLivro", error);
    }
  }

  async removerEmprestimo(id) {
    try {
      const resultado = await this.colecao.deleteOne({ _id: parseInt(id) });
      return resultado;
    } catch (error) {
      tratarErro("removerEmprestimo", error);
    }
  }
}

module.exports = Emprestimo;