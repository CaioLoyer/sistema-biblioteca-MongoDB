const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function conectar() {
  try {
    await client.connect();
    console.log("MongoDB Conectado.");
    return client;
  } catch (error) {
    console.log("Erro ao conectar com o banco de dados:", error.message);
  }
}

async function desconectar() {
  await client.close();
  console.log("MongoDB desconectado.");
}

function getDatabase(nomeBanco) {
  return client.db(nomeBanco);
}

async function proximoId(nomeColecao) {
  const colecao = getDatabase("biblioteca").collection("contadores");
  const resultado = await colecao.findOneAndUpdate(
    { _id: nomeColecao },
    { $inc: { sequencia: 1 } },
    { upsert: true, returnDocument: "after" }
  );
  return resultado.sequencia;
}

module.exports = { conectar, desconectar, getDatabase, proximoId };