const express = require('express');
const { Command } = require('commander');
const dotenv = require('dotenv');

const app = express();

const program = new Command();

program
  .option('-m, --mode <mode>', 'Define o ambiente de trabalho')
  .parse(process.argv);

const options = program.opts();

// Verificando se a opção 'mode' foi definida como 'development' ou 'production'. Caso o modo não seja definido corretamente, exibe uma mensagem de erro e encerra o programa
if (options.mode === 'development') {
  dotenv.config({ path: './.env.dev' });
} else if (options.mode === 'production') {
  dotenv.config({ path: './.env.prod' });
} else {
  console.error('Ambiente de trabalho não definido');
  process.exit(1);
}

const PORT = process.env.PORT;

app.get('/', (req, res) => {
  res.send(`Hello Coders, servidor rodando no modo ${process.env.NODE_ENV} na porta ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});