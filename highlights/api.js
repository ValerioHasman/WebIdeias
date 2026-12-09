const lorem = 'Lorem Ipsum O que é o Lorem Ipsum? O Lorem Ipsum é um texto modelo da indústria tipográfica e de impressão. O Lorem Ipsum tem vindo a ser o texto padrão usado por estas indústrias desde o ano de 1500, quando uma misturou os caracteres de um texto para criar um espécime de livro. Este texto não só sobreviveu 5 séculos, mas também o salto para a tipografia electrónica, mantendo-se essencialmente inalterada. Foi popularizada nos anos 60 com a disponibilização das folhas de Letraset, que continham passagens com Lorem Ipsum, e mais recentemente com os programas de publicação como o Aldus PageMaker que incluíam versões do Lorem Ipsum. Porque é que o usamos? É um fato estabelecido de que um leitor é distraído pelo conteúdo legível de uma página quando analisa a sua mancha gráfica. Logo, o uso de Lorem Ipsum leva a uma distribuição mais ou menos normal de letras, ao contrário do uso de "Conteúdo aqui, conteúdo aqui", tornando-o texto legível. Muitas ferramentas de publicação eletrônica e editores de páginas web usam atualmente o Lorem Ipsum como o modelo de texto usado por omissão, e uma pesquisa por "lorem ipsum" irá encontrar muitos websites ainda na sua infância. Várias versões têm evoluído ao longo dos anos, por vezes por acidente, por vezes propositadamente (como no caso do humor). De onde é que ele vem? Ao contrário da crença popular, o Lorem Ipsum não é simplesmente um texto aleatório. Tem raízes numa peça de literatura clássica em Latim, de 45 AC, tornando-o com mais de 2000 anos. Richard McClintock, um professor de Latim no Colégio Hampden-Sydney, na Virgínia, procurou uma das palavras em Latim mais obscuras (consectetur) numa passagem Lorem Ipsum, e atravessando as cidades do mundo na literatura clássica, descobriu a sua origem. Lorem Ipsum vem das secções 1.10.32 e 1.10.33 do "de Finibus Bonorum et Malorum" (Os Extremos do Bem e do Mal), por Cícero, escrito a 45 AC. Este livro é um tratado na teoria da ética, muito popular durante a Renascença. A primeira linha de Lorem Ipsum, "Lorem ipsum dolor sit amet..." aparece de uma linha na seção 1.10.32. O pedaço mais habitual do Lorem Ipsum usado desde os anos 1500 é reproduzido abaixo para os interessados. As secções 1.10.32 e 1.10.33 do "de Finibus Bonorum et Malorum" do Cícero também estão reproduzidos na sua forma original, acompanhados pela sua tradução em Inglês, versões da tradução de 1914 por H. Rackham. Onde posso arranjar algum? Existem muitas variações das passagens de Lorem Ipsum disponíveis, mas a maior parte sofreu alterações de alguma forma, pela injecção de humor, ou de palavras aleatórias que nem sequer parecem suficientemente credíveis. Se vai usar uma passagem do Lorem Ipsum, deve ter a certeza que não contém nada de embaraçoso escondido no meio do texto. Todos os geradores de Lorem Ipsum na Internet acabam por repetir porções de texto pré-definido, como necessário, fazendo com que este seja o primeiro verdadeiro gerador na Internet. Usa um dicionário de 200 palavras em Latim, combinado com uma dúzia de modelos de frases, para gerar Lorem Ipsum que pareçam razoáveis. Desta forma, o Lorem Ipsum gerado é sempre livre de repetição, ou de injecção humorística, etc.'.split("\u0020");

const vogais = ["A", "E", "I", "O", "U"];
const consoante = ["B", "C", "D", "F", "G", "H", "J", "K", "L", "M", "N", "P", "R", "S", "T", "V", "W", "X", "Y", "Z"];
const terminais = ["L", "M", "N", "R", "S"];
const digrafos = ["BR", "CR", "DR", "FR", "GR", "PR", "TR", "VR", "BL", "CL", "DL", "FL", "GL", "PL", "TL", "VL", "CH", "NH", "LH"];
const naoVogais = [...consoante, ...digrafos, ""];

function pegarOuNaoTerminal() {
  return terminais[getRandomInt(0, terminais.length * 3)] || "";
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function sortear(array) {
  return array[getRandomInt(0, array.length)];
}

function convertToCamelCase(str = "") {
  return str
    .toLowerCase()
    .split(" ")
    .map((word, index) => {
      if (index != 0 && word.length <= 3)
        return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function gerarNome() {
  const nSilabas = getRandomInt(1, 6);
  let palavra = "";
  for (let indice = 0; indice <= nSilabas; indice++)
    palavra += sortear(naoVogais) + sortear(vogais) + pegarOuNaoTerminal();
  return palavra;
}

function gerarNomeInteiro(palavras = 5) {
  let nomeInteiro = [];

  for (let indice = 0; indice < palavras; indice++)
    nomeInteiro.push(gerarNome());

  return convertToCamelCase(
    nomeInteiro.join(" ")
  );
}

function obterFragmento() {
  const total = lorem.length - 20;
  const inicio = getRandomInt(0, total);
  return lorem.slice(
    inicio,
    inicio + 20
  ).join("\u0020");
}

function gerar() {
  const lista = new Array(1_000_000);
  for (let indice = 0; indice < lista.length; indice++) {
    lista[indice] = {
      titulo: gerarNomeInteiro(1),
      nome: gerarNomeInteiro(),
      comentario: obterFragmento(),
      data: dataAleatoria(),
      indice
    }
  }
  return lista;
}

/** @param {Date} inicio @param {Date} fim */
function dataAleatoria(inicio = new Date(2015, 0, 1), fim = new Date()) {
  const ms = inicio.getTime() + Math.random() * (fim.getTime() - inicio.getTime());
  return new Date(ms).toLocaleDateString("pt-BR");
}

self.onmessage = (msg) => {
  self.postMessage(gerar());
};
