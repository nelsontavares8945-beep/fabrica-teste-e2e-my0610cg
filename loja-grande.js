// Loja Grande - arquivo de teste da Fabrica Fibas
// Arquivo grande de proposito: testa o envio em partes e a correcao de arquivo existente.
// Nao e usado pelo site; e um conjunto de funcoes utilitarias de uma loja.

const LOJA_VERSAO = '1.0.0';

function formatarPreco(valor) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
}

/**
 * Processa um pedido calculando o total dos itens e aplicando desconto caso o cupom FRETE0001 seja utilizado.
 * @param {Array<{preco: number, quantidade: number}>} itens - Lista de itens do pedido.
 * @param {string} cupom - Código do cupom de desconto.
 * @returns {number} Valor total arredondado do pedido.
 * @example
 * processarPedido0001([{ preco: 100, quantidade: 2 }], 'FRETE0001'); // Retorna 180.00
 */
function processarPedido0001(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0001') {
    total = total * 0.85;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0002(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0002') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0003(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0003') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0004(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0004') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0005(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0005') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0006(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0006') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0007(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0007') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0008(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0008') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0009(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0009') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0010(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0010') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0011(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0011') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0012(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0012') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0013(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0013') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0014(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0014') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0015(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0015') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0016(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0016') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0017(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0017') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0018(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0018') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0019(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0019') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0020(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0020') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0021(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0021') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0022(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0022') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0023(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0023') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0024(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0024') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0025(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0025') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0026(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0026') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0027(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0027') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0028(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0028') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0029(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0029') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0030(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0030') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0031(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0031') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0032(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0032') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0033(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0033') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0034(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0034') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0035(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0035') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0036(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0036') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0037(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0037') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0038(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0038') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0039(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0039') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0040(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0040') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0041(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0041') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0042(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0042') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0043(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0043') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0044(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0044') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0045(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0045') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0046(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0046') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0047(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0047') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0048(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0048') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0049(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0049') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0050(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0050') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0051(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0051') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0052(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0052') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0053(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0053') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0054(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0054') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0055(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0055') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0056(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0056') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0057(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0057') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0058(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0058') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0059(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0059') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0060(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0060') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0061(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0061') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0062(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0062') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0063(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0063') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0064(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0064') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0065(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0065') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0066(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0066') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0067(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0067') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0068(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0068') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0069(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0069') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0070(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0070') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0071(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0071') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0072(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0072') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0073(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0073') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0074(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0074') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0075(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0075') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0076(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0076') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0077(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0077') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0078(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0078') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0079(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0079') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0080(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0080') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0081(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0081') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0082(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0082') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0083(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0083') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0084(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0084') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0085(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0085') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0086(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0086') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0087(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0087') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0088(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0088') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0089(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0089') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0090(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0090') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0091(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0091') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0092(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0092') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0093(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0093') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0094(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0094') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0095(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0095') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0096(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0096') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0097(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0097') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0098(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0098') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0099(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0099') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0100(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0100') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0101(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0101') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0102(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0102') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0103(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0103') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0104(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0104') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0105(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0105') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0106(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0106') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0107(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0107') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0108(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0108') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0109(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0109') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0110(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0110') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0111(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0111') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0112(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0112') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0113(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0113') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0114(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0114') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0115(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0115') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0116(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0116') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0117(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0117') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0118(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0118') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0119(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0119') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0120(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0120') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0121(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0121') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0122(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0122') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0123(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0123') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0124(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0124') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0125(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0125') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0126(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0126') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0127(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0127') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0128(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0128') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0129(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0129') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0130(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0130') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0131(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0131') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0132(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0132') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0133(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0133') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0134(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0134') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0135(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0135') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0136(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0136') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0137(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0137') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0138(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0138') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0139(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0139') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0140(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0140') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0141(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0141') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0142(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0142') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0143(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0143') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0144(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0144') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0145(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0145') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0146(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0146') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0147(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0147') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0148(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0148') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0149(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0149') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0150(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0150') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0151(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0151') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0152(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0152') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0153(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0153') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0154(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0154') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0155(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0155') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0156(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0156') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0157(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0157') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0158(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0158') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0159(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0159') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0160(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0160') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0161(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0161') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0162(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0162') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0163(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0163') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0164(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0164') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0165(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0165') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0166(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0166') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0167(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0167') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0168(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0168') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0169(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0169') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0170(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0170') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0171(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0171') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0172(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0172') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0173(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0173') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0174(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0174') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0175(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0175') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0176(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0176') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0177(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0177') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0178(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0178') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0179(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0179') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0180(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0180') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0181(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0181') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0182(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0182') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0183(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0183') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0184(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0184') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0185(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0185') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0186(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0186') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0187(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0187') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0188(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0188') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0189(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0189') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0190(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0190') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0191(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0191') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0192(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0192') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0193(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0193') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0194(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0194') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0195(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0195') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0196(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0196') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0197(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0197') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0198(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0198') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0199(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0199') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0200(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0200') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0201(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0201') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0202(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0202') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0203(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0203') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0204(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0204') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0205(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0205') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0206(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0206') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0207(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0207') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0208(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0208') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0209(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0209') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0210(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0210') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0211(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0211') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0212(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0212') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0213(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0213') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0214(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0214') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0215(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0215') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0216(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0216') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0217(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0217') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0218(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0218') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0219(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0219') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0220(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0220') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0221(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0221') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0222(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0222') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0223(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0223') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0224(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0224') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0225(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0225') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0226(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0226') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0227(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0227') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0228(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0228') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0229(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0229') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0230(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0230') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0231(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0231') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0232(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0232') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0233(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0233') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0234(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0234') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0235(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0235') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0236(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0236') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0237(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0237') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0238(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0238') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0239(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0239') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0240(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0240') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

/**
 * Calcula o valor total após a aplicação de um percentual de desconto.
 * 
 * @param {number} valorTotal - O valor total original sobre o qual o desconto será aplicado.
 * @param {number} percentual - O percentual de desconto a ser aplicado (ex: 10 para 10%).
 * @returns {number} O valor final arredondado para duas casas decimais após a aplicação do desconto.
 * @example calcularDesconto(200, 25); // Retorna 150
 */
function calcularDesconto(valorTotal, percentual) {
  return Math.round((valorTotal - valorTotal * (percentual / 100)) * 100) / 100;
}

function processarPedido0241(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0241') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0242(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0242') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0243(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0243') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0244(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0244') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0245(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0245') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0246(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0246') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0247(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0247') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0248(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0248') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0249(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0249') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0250(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0250') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0251(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0251') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0252(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0252') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0253(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0253') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0254(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0254') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0255(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0255') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0256(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0256') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0257(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0257') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0258(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0258') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0259(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0259') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0260(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0260') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0261(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0261') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0262(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0262') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0263(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0263') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0264(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0264') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0265(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0265') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0266(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0266') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0267(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0267') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0268(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0268') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0269(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0269') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0270(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0270') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0271(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0271') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0272(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0272') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0273(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0273') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0274(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0274') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0275(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0275') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0276(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0276') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0277(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0277') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0278(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0278') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0279(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0279') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0280(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0280') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0281(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0281') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0282(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0282') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0283(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0283') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0284(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0284') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0285(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0285') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0286(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0286') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0287(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0287') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0288(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0288') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0289(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0289') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0290(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0290') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0291(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0291') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0292(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0292') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0293(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0293') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0294(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0294') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0295(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0295') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0296(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0296') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0297(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0297') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0298(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0298') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0299(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0299') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0300(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0300') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0301(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0301') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0302(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0302') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0303(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0303') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0304(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0304') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0305(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0305') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0306(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0306') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0307(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0307') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0308(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0308') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0309(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0309') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0310(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0310') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0311(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0311') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0312(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0312') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0313(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0313') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0314(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0314') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0315(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0315') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0316(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0316') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0317(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0317') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0318(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0318') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0319(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0319') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0320(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0320') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0321(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0321') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0322(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0322') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0323(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0323') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0324(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0324') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0325(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0325') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0326(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0326') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0327(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0327') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0328(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0328') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0329(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0329') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0330(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0330') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0331(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0331') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0332(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0332') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0333(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0333') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0334(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0334') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0335(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0335') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0336(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0336') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0337(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0337') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0338(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0338') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0339(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0339') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0340(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0340') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0341(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0341') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0342(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0342') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0343(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0343') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0344(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0344') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0345(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0345') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0346(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0346') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0347(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0347') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0348(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0348') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0349(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0349') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0350(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0350') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0351(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0351') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0352(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0352') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0353(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0353') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0354(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0354') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0355(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0355') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0356(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0356') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0357(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0357') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0358(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0358') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0359(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0359') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0360(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0360') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0361(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0361') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0362(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0362') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0363(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0363') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0364(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0364') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0365(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0365') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0366(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0366') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0367(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0367') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0368(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0368') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0369(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0369') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0370(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0370') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0371(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0371') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0372(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0372') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0373(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0373') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0374(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0374') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0375(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0375') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0376(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0376') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0377(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0377') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0378(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0378') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0379(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0379') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0380(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0380') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0381(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0381') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0382(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0382') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0383(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0383') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0384(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0384') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0385(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0385') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0386(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0386') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0387(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0387') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0388(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0388') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0389(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0389') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0390(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0390') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0391(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0391') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0392(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0392') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0393(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0393') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0394(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0394') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0395(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0395') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0396(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0396') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0397(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0397') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0398(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0398') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0399(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0399') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0400(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0400') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0401(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0401') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0402(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0402') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0403(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0403') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0404(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0404') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0405(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0405') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0406(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0406') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0407(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0407') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0408(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0408') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0409(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0409') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0410(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0410') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0411(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0411') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0412(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0412') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0413(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0413') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0414(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0414') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0415(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0415') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0416(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0416') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0417(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0417') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0418(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0418') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0419(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0419') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0420(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0420') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0421(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0421') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0422(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0422') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0423(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0423') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0424(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0424') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0425(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0425') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0426(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0426') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0427(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0427') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0428(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0428') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0429(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0429') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0430(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0430') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0431(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0431') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0432(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0432') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0433(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0433') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0434(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0434') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0435(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0435') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0436(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0436') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0437(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0437') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0438(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0438') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0439(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0439') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0440(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0440') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0441(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0441') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0442(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0442') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0443(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0443') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0444(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0444') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0445(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0445') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0446(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0446') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0447(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0447') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0448(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0448') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0449(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0449') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0450(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0450') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0451(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0451') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0452(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0452') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0453(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0453') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0454(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0454') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0455(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0455') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0456(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0456') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0457(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0457') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0458(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0458') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0459(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0459') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0460(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0460') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0461(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0461') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0462(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0462') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0463(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0463') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0464(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0464') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0465(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0465') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0466(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0466') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0467(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0467') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0468(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0468') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0469(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0469') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0470(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0470') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0471(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0471') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0472(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0472') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0473(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0473') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0474(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0474') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0475(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0475') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0476(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0476') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0477(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0477') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0478(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0478') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0479(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0479') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function processarPedido0480(itens, cupom) {
  let total = 0;
  for (const item of itens) {
    total += item.preco * item.quantidade;
  }
  if (cupom === 'FRETE0480') {
    total = total * 0.95;
  }
  return Math.round(total * 100) / 100;
}

function resumoDaLoja(itens) {
  const total = itens.reduce((s, it) => s + it.preco * it.quantidade, 0);
  return { versao: LOJA_VERSAO, total: total };
}
