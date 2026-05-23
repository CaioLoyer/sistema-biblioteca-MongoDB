const Emprestimo = require("../repositories/Emprestimo.js");

class EmprestimoService {
  constructor() {
    this.emprestimoRepo = new Emprestimo();
  }

  async registrarEmprestimo(emprestimo) {
    const resultado = await this.emprestimoRepo.registrarEmprestimo(emprestimo);
    return resultado;
  }

  async buscarTodos() {
    const emprestimos = await this.emprestimoRepo.buscarTodos();
    return emprestimos;
  }

  async buscarPorId(id) {
    const emprestimo = await this.emprestimoRepo.buscarPorId(id);
    return emprestimo;
  }

  async buscarPorUsuario(nomeUsuario) {
    const emprestimos = await this.emprestimoRepo.buscarPorUsuario(nomeUsuario);
    return emprestimos;
  }

  async devolverLivro(id) {
    const resultado = await this.emprestimoRepo.devolverLivro(id);
    return resultado;
  }

  async removerEmprestimo(id) {
    const resultado = await this.emprestimoRepo.removerEmprestimo(id);
    return resultado;
  }
}

module.exports = EmprestimoService;
