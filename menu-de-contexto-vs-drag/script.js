import * as bootstrap from 'bootstrap';
import { NavTabs } from './componentes/navtabs.js';
import Elemento from "Elemento";
import { ordenabilizar } from './componentes/ordenabilidade.js';
import { aplicarMenuGenerico } from './componentes/MenuContexto.js';
import AtivadorMenu from './componentes/MenuContextoClasses/AtivadorMenu.js';
import SeparadorMenu from './componentes/MenuContextoClasses/SeparadorMenu.js';
import CascataMenu from './componentes/MenuContextoClasses/CascataMenu.js';
import listaTiposArquivos from './componentes/listaTiposArquivos.js';
import ModoTema from './componentes/ModoTema.js';
import { maisMenus } from './componentes/subsmenu.js';


const ordenador = ordenabilizar(
  Elemento.div(
    {
      className: "container",
    },
    ...NavTabs(
      {
        navitem: "Lorem Ipsum",
        tabpane: "O Lorem Ipsum é um texto modelo da indústria tipográfica e de impressão. O Lorem Ipsum tem vindo a ser o texto padrão usado por estas indústrias desde o ano de 1500, quando uma misturou os caracteres de um texto para criar um espécime de livro. Este texto não só sobreviveu 5 séculos, mas também o salto para a tipografia electrónica, mantendo-se essencialmente inalterada. Foi popularizada nos anos 60 com a disponibilização das folhas de Letraset, que continham passagens com Lorem Ipsum, e mais recentemente com os programas de publicação como o Aldus PageMaker que incluíam versões do Lorem Ipsum."
      },
      {
        navitem: "Porque é que o usamos?",
        tabpane: "É um fato estabelecido de que um leitor é distraído pelo conteúdo legível de uma página quando analisa a sua mancha gráfica. Logo, o uso de Lorem Ipsum leva a uma distribuição mais ou menos normal de letras, ao contrário do uso de \"Conteúdo aqui, conteúdo aqui\", tornando-o texto legível. Muitas ferramentas de publicação eletrônica e editores de páginas web usam atualmente o Lorem Ipsum como o modelo de texto usado por omissão, e uma pesquisa por \"lorem ipsum\" irá encontrar muitos websites ainda na sua infância. Várias versões têm evoluído ao longo dos anos, por vezes por acidente, por vezes propositadamente (como no caso do humor)."
      },
      {
        navitem: "De onde é que ele vem?",
        tabpane: "Ao contrário da crença popular, o Lorem Ipsum não é simplesmente um texto aleatório. Tem raízes numa peça de literatura clássica em Latim, de 45 AC, tornando-o com mais de 2000 anos. Richard McClintock, um professor de Latim no Colégio Hampden-Sydney, na Virgínia, procurou uma das palavras em Latim mais obscuras (consectetur) numa passagem Lorem Ipsum, e atravessando as cidades do mundo na literatura clássica, descobriu a sua origem. Lorem Ipsum vem das secções 1.10.32 e 1.10.33 do \"de Finibus Bonorum et Malorum\" (Os Extremos do Bem e do Mal), por Cícero, escrito a 45 AC. Este livro é um tratado na teoria da ética, muito popular durante a Renascença. A primeira linha de Lorem Ipsum, \"Lorem ipsum dolor sit amet...\" aparece de uma linha na seção 1.10.32."
      },
      {
        navitem: "Habitual",
        tabpane: "O pedaço mais habitual do Lorem Ipsum usado desde os anos 1500 é reproduzido abaixo para os interessados. As secções 1.10.32 e 1.10.33 do \"de Finibus Bonorum et Malorum\" do Cícero também estão reproduzidos na sua forma original, acompanhados pela sua tradução em Inglês, versões da tradução de 1914 por H. Rackham."
      },
      {
        navitem: "Onde posso arranjar algum?",
        tabpane: "Existem muitas variações das passagens de Lorem Ipsum disponíveis, mas a maior parte sofreu alterações de alguma forma, pela injecção de humor, ou de palavras aleatórias que nem sequer parecem suficientemente credíveis. Se vai usar uma passagem do Lorem Ipsum, deve ter a certeza que não contém nada de embaraçoso escondido no meio do texto. Todos os geradores de Lorem Ipsum na Internet acabam por repetir porções de texto pré-definido, como necessário, fazendo com que este seja o primeiro verdadeiro gerador na Internet. Usa um dicionário de 200 palavras em Latim, combinado com uma dúzia de modelos de frases, para gerar Lorem Ipsum que pareçam razoáveis. Desta forma, o Lorem Ipsum gerado é sempre livre de repetição, ou de injecção humorística, etc."
      },
    )
  ),
  "li"
);

ordenador.restaurar();

aplicarMenuGenerico(
  document.body,
  new CascataMenu(
    {
      icone: "bi bi-eye",
      nome: "Exibir"
    },
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Ícones grandes"
      },
      () => { alert("Rodar") }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Ícones médios"
      },
      () => { alert("Rodar") }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Ícones pequenos"
      },
      () => { alert("Rodar") }
    ),
    new SeparadorMenu(),
    new AtivadorMenu(
      {
        icone: "bi bi-check",
        nome: "Organizar ícones automaticamente"
      },
      () => { alert("Rodar") }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-check",
        nome: "Alinhar ícones à grade"
      },
      () => { alert("Rodar") }
    ),
    new SeparadorMenu(),
    new AtivadorMenu(
      {
        icone: "bi bi-check",
        nome: "Mostrar área de trabalho"
      },
      () => { alert("Rodar") }
    ),
  ),
  new CascataMenu(
    {
      icone: "bi bi-arrow-down-up",
      nome: "Classificar por"
    },
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Nome"
      },
      () => { }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Tamenho"
      },
      () => { }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Tipo de arquivo"
      },
      () => { }
    ),
    new AtivadorMenu(
      {
        icone: "bi bi-dot",
        nome: "Data de modificação"
      },
      () => { }
    )
  ),
  new AtivadorMenu(
    {
      icone: "bi bi-arrow-repeat",
      nome: "Atualizar"
    },
    () => { location.reload(); }
  ),
  new SeparadorMenu(),
  new CascataMenu(
    {
      icone: "bi bi-plus-lg",
      nome: "Novo"
    },
    ...listaTiposArquivos().map(i => new AtivadorMenu(i, () => { }))
  ),
  maisMenus(),
  new SeparadorMenu(),
  new AtivadorMenu(
    {
      icone: "bi bi-image",
      nome: "Explorar plano de fundo"
    },
    () => { alert("Rodar") }
  ),
  new AtivadorMenu(
    {
      icone: "bi bi-gear",
      nome: "Configuração de exibição"
    },
    () => { alert("Rodar") }
  ),
  new AtivadorMenu(
    {
      icone: "bi bi-brush",
      nome: "Personalizar"
    },
    () => { alert("Rodar") }
  ),
);

document.body.append(
  Elemento.nav(
    {
      className: "d-flex p-2 mb-2 bg-body-tertiary"
    },
    "Navegue",
    Elemento.div(
      { className: "ms-auto" },
      ModoTema()
    )
  ),
  ordenador.container,
  Elemento.div(
    {
      style: {
        height: "100vh"
      }
    }
  )
);

