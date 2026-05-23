const Livro = require("../repositories/Livro.js");

class LivroService {
  constructor() {
    this.livroRepo = new Livro();
  }

  async cadastrarLivro(livro) {
    const resultado = await this.livroRepo.cadastrarLivro(livro);
    return resultado;
  }

  async buscarTodos() {
    const livros = await this.livroRepo.buscarTodos();
    return livros;
  }

  async buscarPorId(id) {
    const livro = await this.livroRepo.buscarPorId(id);
    return livro;
  }

  async atualizarLivro(id, dados) {
    const resultado = await this.livroRepo.atualizarLivro(id, dados);
    return resultado;
  }

  async removerLivro(id) {
    const resultado = await this.livroRepo.removerLivro(id);
    return resultado;
  }
}

module.exports = LivroService;
