import Elemento from "./Elemento.js";
import SearchHighlight from "./SearchHighlight/SearchHighlight.js";

class msPrint {
  #ms = Date.now();
  nextMs() {
    const msNow = Date.now()
    const gap = msNow - this.#ms;
    this.#ms = msNow;
    return gap;
  }
}

document.body.append(
  Elemento.div(
    { className: "m-2" },
    buscar()
  )
);
monitorDeTrava();

function buscar() {
  const listGroup = Elemento.div({ className: "list-group my-2 gap-1" });
  const input = Elemento.input({ type: "search", className: "form-control-plaintext p-0 border-0" });
  const buscador = new SearchHighlight(listGroup);

  buscador.className = "fw-bold text-body";

  buscador.callbackTexto = (item) => { return `${item.titulo} ${item.nome} ${item.comentario} ${item.data}` };

  buscador.callbackDestacar = (item, termos) => Elemento.button(
    { className: "list-group-item list-group-item-action border-0 rounded-3 outline-primary" },
    Elemento.div(
      { className: "d-flex w-100 justify-content-between" },
      Elemento.span({ className: "small fst-italic me-2 col-auto" }, item.indice, ' º'),
      Elemento.h5({ className: "mb-1 me-auto" }, buscador.destacar(item.titulo, termos)),
      Elemento.small({}, buscador.destacar(item.data, termos))
    ),
    Elemento.p({ className: "mb-1" }, buscador.destacar(item.nome, termos)),
    Elemento.span({ className: "text-body-secondary small" }, buscador.destacar(item.comentario, termos))
  );

  dadosPseudoApi().then(v => { buscador.dados = v });

  input.addEventListener(
    "input",
    (ev) => {
      if (input.value === "mais") {
        dadosPseudoApi().then(v => { buscador.adicionarDados(v) });
      }
      buscador.buscar(ev.target.value);
    }
  )

  buscador.addEventListener(
    "carregado",
    () => statusLoad.replaceChildren(biSearch)
  );

  buscador.addEventListener(
    "buscando",
    () => { statusLoad.replaceChildren(spinner); }
  );

  const biSearch = Elemento.i({ className: "bi bi-search" });
  const statusLoad = Elemento.span({ className: "ms-2" }, biSearch);
  const spinner = Elemento.span({ className: "spinner-border spinner-border-sm border-1", role: "status" });

  return Elemento.search(
    { className: "my-3 mx-auto", style: { maxWidth: "512px" } },
    Elemento.div(
      { className: "p-2 sticky-top" },
      Elemento.label(
        { className: "form-control rounded-3 d-flex shadow-none" },
        input,
        statusLoad
      )
    ),
    listGroup
  )
}

async function dadosPseudoApi() {
  const worker = new Worker("./api.js");
  const { promise, resolve } = Promise.withResolvers();

  worker.postMessage("dados");
  worker.addEventListener(
    "message",
    (ev) => {
      resolve(ev.data)
    }
  )
  return promise;
}

/** @param {Date} inicio @param {Date} fim */
function dataAleatoria(inicio = new Date(2015, 0, 1), fim = new Date()) {
  const ms = inicio.getTime() + Math.random() * (fim.getTime() - inicio.getTime());
  return new Date(ms).toLocaleDateString("pt-BR");
}

function monitorDeTrava() {

  const div = Elemento.div(
    { className: "teste-trava-frame d-flex justify-content-end" },
    Elemento.div({ className: "pilula bg-primary rounded-3" })
  )

  const toggle = () => {
    div.classList.toggle("ativo");
  }

  div.addEventListener("transitionend", toggle);

  setTimeout(toggle);

  document.body.append(
    Elemento.div(
      {
        className: "fixed-bottom my-2 ms-auto me-2 pe-none opacity-75 border-bottom border-primary-subtle bg-body-tertiary rounded-3",
        style: { maxWidth: "500px" }
      },
      Elemento.div(
        { className: "position-relative" },
        div,
        Elemento.div(
          { className: "position-absolute bottom-0 ms-3 mb-1" },
          "Monitor De Trava"
        )
      )
    )
  )
}

(function theme() {
  document.documentElement.dataset.bsTheme =
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();