function tratarErro(operacao, error) {
  console.log(`Erro em ${operacao}: ${error.message}`);
}

module.exports = { tratarErro };
