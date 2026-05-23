const { conectar, desconectar } = require("./db/MongoClient.js");
const LivroService = require("./services/LivroService.js");
const EmprestimoService = require("./services/EmprestimoService.js");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function solicitar(solicitacao) {
  return new Promise((resolve) => rl.question(solicitacao, resolve));
}

function exibirMenuPrincipal() {
  console.log("\n=============================");
  console.log("     SISTEMA DE BIBLIOTECA   ");
  console.log("=============================");
  console.log("1. Livros");
  console.log("2. Empréstimos");
  console.log("0. Sair");
  console.log("-----------------------------");
}

function exibirMenuLivros() {
  console.log("\n--- MENU LIVROS ---");
  console.log("1. Cadastrar livro");
  console.log("2. Listar todos os livros");
  console.log("3. Buscar livro por ID");
  console.log("4. Atualizar livro");
  console.log("5. Remover livro");
  console.log("0. Voltar");
}

function exibirMenuEmprestimos() {
  console.log("\n--- MENU EMPRÉSTIMOS ---");
  console.log("1. Registrar empréstimo");
  console.log("2. Listar todos os empréstimos");
  console.log("3. Buscar empréstimo por ID");
  console.log("4. Buscar empréstimos por usuário");
  console.log("5. Devolver livro");
  console.log("6. Remover empréstimo");
  console.log("0. Voltar");
}

async function cadastrarLivro(livroService) {
  console.log("\n-- Cadastrar Livro --");
  const titulo = await solicitar("Título: ");
  const autor = await solicitar("Autor: ");
  const isbn = await solicitar("ISBN: ");
  const anoPublicacao = parseInt(await solicitar("Ano de publicação: "));
  const genero = await solicitar("Gênero: ");
  const quantidadeEstoque = parseInt(
    await solicitar("Quantidade em estoque: "),
  );

  const resultado = await livroService.cadastrarLivro({
    titulo,
    autor,
    isbn,
    anoPublicacao,
    genero,
    quantidadeEstoque,
  });

  console.log("Livro cadastrado com ID:", resultado.insertedId);
}

async function listarLivros(livroService) {
  console.log("\n-- Todos os Livros --");
  const livros = await livroService.buscarTodos();

  if (livros.length === 0) {
    console.log("Nenhum livro encontrado.");
    return;
  }

  livros.forEach((l) =>
    console.log(
      `[${l._id}] ${l.titulo} - ${l.autor} | Estoque: ${l.quantidadeEstoque}`,
    ),
  );
}

async function buscarLivroPorId(livroService) {
  console.log("\n-- Buscar Livro por ID --");
  const id = await solicitar("ID do livro: ");
  const livro = await livroService.buscarPorId(id);

  if (!livro) {
    console.log("Livro não encontrado.");
    return;
  }

  console.log(`Título: ${livro.titulo}`);
  console.log(`Autor: ${livro.autor}`);
  console.log(`ISBN: ${livro.isbn}`);
  console.log(`Ano: ${livro.anoPublicacao}`);
  console.log(`Gênero: ${livro.genero}`);
  console.log(`Estoque: ${livro.quantidadeEstoque}`);
}

async function atualizarLivro(livroService) {
  console.log("\n-- Atualizar Livro --");
  const id = await solicitar("ID do livro: ");
  console.log("Deixe em branco os campos que não deseja alterar.");

  const titulo = await solicitar("Novo título: ");
  const autor = await solicitar("Novo autor: ");
  const estoqueInput = await solicitar("Nova quantidade em estoque: ");

  const dados = {};
  if (titulo) dados.titulo = titulo;
  if (autor) dados.autor = autor;
  if (estoqueInput) dados.quantidadeEstoque = parseInt(estoqueInput);

  await livroService.atualizarLivro(id, dados);
  console.log("Livro atualizado.");
}

async function removerLivro(livroService) {
  console.log("\n-- Remover Livro --");
  const id = await solicitar("ID do livro: ");
  await livroService.removerLivro(id);
  console.log("Livro removido.");
}

async function registrarEmprestimo(emprestimoService) {
  console.log("\n-- Registrar Empréstimo --");
  const livroId = await solicitar("ID do livro: ");
  const nomeUsuario = await solicitar("Nome do usuário: ");
  const dataDevolucaoPrevista = await solicitar(
    "Data de devolução prevista (AAAA-MM-DD): ",
  );

  const resultado = await emprestimoService.registrarEmprestimo({
    livroId,
    nomeUsuario,
    dataEmprestimo: new Date(),
    dataDevolucaoPrevista: new Date(dataDevolucaoPrevista),
    status: "ativo",
  });

  console.log("Empréstimo registrado com ID:", resultado.insertedId);
}

async function listarEmprestimos(emprestimoService) {
  console.log("\n-- Todos os Empréstimos --");
  const emprestimos = await emprestimoService.buscarTodos();

  if (emprestimos.length === 0) {
    console.log("Nenhum empréstimo encontrado.");
    return;
  }

  emprestimos.forEach((e) =>
    console.log(
      `[${e._id}] ${e.nomeUsuario} | Livro: ${e.livroId} | Status: ${e.status}`,
    ),
  );
}

async function buscarEmprestimoPorId(emprestimoService) {
  console.log("\n-- Buscar Empréstimo por ID --");
  const id = await solicitar("ID do empréstimo: ");
  const emprestimo = await emprestimoService.buscarPorId(id);

  if (!emprestimo) {
    console.log("Empréstimo não encontrado.");
    return;
  }

  console.log(`Usuário: ${emprestimo.nomeUsuario}`);
  console.log(`Livro ID: ${emprestimo.livroId}`);
  console.log(`Status: ${emprestimo.status}`);
  console.log(`Data empréstimo: ${emprestimo.dataEmprestimo}`);
  console.log(`Devolução prevista: ${emprestimo.dataDevolucaoPrevista}`);
}

async function buscarEmprestimosPorUsuario(emprestimoService) {
  console.log("\n-- Buscar Empréstimos por Usuário --");
  const nomeUsuario = await solicitar("Nome do usuário: ");
  const emprestimos = await emprestimoService.buscarPorUsuario(nomeUsuario);

  if (emprestimos.length === 0) {
    console.log("Nenhum empréstimo encontrado para este usuário.");
    return;
  }

  emprestimos.forEach((e) =>
    console.log(`[${e._id}] Livro: ${e.livroId} | Status: ${e.status}`),
  );
}

async function devolverLivro(emprestimoService) {
  console.log("\n-- Devolver Livro --");
  const id = await solicitar("ID do empréstimo: ");
  await emprestimoService.devolverLivro(id);
  console.log("Devolução registrada.");
}

async function removerEmprestimo(emprestimoService) {
  console.log("\n-- Remover Empréstimo --");
  const id = await solicitar("ID do empréstimo: ");
  await emprestimoService.removerEmprestimo(id);
  console.log("Empréstimo removido.");
}

async function menuLivros(livroService) {
  let voltar = false;

  while (!voltar) {
    exibirMenuLivros();
    const opcao = await solicitar("Escolha uma opção: ");

    switch (opcao.trim()) {
      case "1":
        await cadastrarLivro(livroService);
        break;
      case "2":
        await listarLivros(livroService);
        break;
      case "3":
        await buscarLivroPorId(livroService);
        break;
      case "4":
        await atualizarLivro(livroService);
        break;
      case "5":
        await removerLivro(livroService);
        break;
      case "0":
        voltar = true;
        break;
      default:
        console.log("Opção inválida.");
    }
  }
}

async function menuEmprestimos(emprestimoService) {
  let voltar = false;

  while (!voltar) {
    exibirMenuEmprestimos();
    const opcao = await solicitar("Escolha uma opção: ");

    switch (opcao.trim()) {
      case "1":
        await registrarEmprestimo(emprestimoService);
        break;
      case "2":
        await listarEmprestimos(emprestimoService);
        break;
      case "3":
        await buscarEmprestimoPorId(emprestimoService);
        break;
      case "4":
        await buscarEmprestimosPorUsuario(emprestimoService);
        break;
      case "5":
        await devolverLivro(emprestimoService);
        break;
      case "6":
        await removerEmprestimo(emprestimoService);
        break;
      case "0":
        voltar = true;
        break;
      default:
        console.log("Opção inválida.");
    }
  }
}

async function main() {
  await conectar();

  const livroService = new LivroService();
  const emprestimoService = new EmprestimoService();

  let executando = true;

  while (executando) {
    exibirMenuPrincipal();
    const opcao = await solicitar("Escolha uma opção: ");

    switch (opcao.trim()) {
      case "1":
        await menuLivros(livroService);
        break;
      case "2":
        await menuEmprestimos(emprestimoService);
        break;
      case "0":
        executando = false;
        break;
      default:
        console.log("Opção inválida.");
    }
  }

  rl.close();
  await desconectar();
}

main();
