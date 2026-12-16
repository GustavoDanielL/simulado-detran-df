// Gera LEITURA.md a partir de dados/leitura.js, trocando [[id]] pelos links das fontes oficiais.
// Uso: node scripts/gerar-leitura-md.js
const fs=require('fs'),path=require('path');
global.window={};
require(path.join(__dirname,'../dados/fontes.js'));
require(path.join(__dirname,'../dados/leitura.js'));
const md=window.LEITURA.trim().replace(/\[\[(\w+)\]\]/g,(m,k)=>{const f=window.FONTES[k];return f?`[${f.nome}](${f.url})`:m});
fs.writeFileSync(path.join(__dirname,'../LEITURA.md'),md+'\n');
console.log('LEITURA.md gerado');
