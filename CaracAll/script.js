import _ from "./Elemento.js";
import ToastSimples from "./Toast.js";

document.body.append(
  _.div({ className: "bg-body-secondary" },
    controle(),
    _.section({ className: "container-fluid py-3" },
      _.div(
        {
          className: "row gx-1 gy-1 justify-content-center flex-wrap",
          id: "container"
        }
      )
    )
  )
);

function buscar() {
  exibir(inpQuantidade.value, inpIntervalo.value)
}

function controle() {
  return _.div(
    {
      className: "d-flex gap-1 p-1",
      oninput: () => {
        buscar();
      }
    },
    _.button(
      {
        className: "btn btn-secondary",
        type: "button",
        onclick: () => { menos(); buscar(); }
      },
      _.i({ className: "bi bi-chevron-left" })
    ),
    _.input({
      id: "inpQuantidade",
      name: "inicio",
      inputMode: "numeric",
      className: "form-control font-monospace sizing-content",
      type: "number",
      value: 120000,
      placeholder: "Iníciar em…",
      max: 1114111,
      min: 0,
      required: true,
    }),
    _.input({
      id: "inpIntervalo",
      name: "intervalo",
      inputMode: "numeric",
      className: "form-control font-monospace sizing-content",
      type: "number",
      value: 200,
      placeholder: "Intervalo de…",
      max: 1114111,
      min: 0,
      required: true,
      step: 100
    }),
    _.button({ className: "btn btn-secondary", type: "button", onclick: () => { mais(); buscar() } },
      _.i({ className: "bi bi-chevron-right" })
    ),
    _.div({ className: "d-flex gap-1" },
      _.input({
        oninput: (ev) => {
          ev.stopPropagation();
          irAte(ev.currentTarget.value);
        },
        name: "caracAll",
        className: "form-control sizing-content",
        type: "text",
        inputMode: "search",
        placeholder: "…",
        value: String.fromCodePoint(128570),
        maxLength: 16,
        minLength: 1,
        required: true,
      }),
    )
  );
}

const container = document.getElementById("container");

function mais() {
  inpQuantidade.value = Number.parseInt(inpQuantidade.value) + Number.parseInt(inpIntervalo.value);
}

function menos() {
  inpQuantidade.value = Number.parseInt(inpQuantidade.value) - Number.parseInt(inpIntervalo.value);
}

function irAte(char) {
  const n = char.codePointAt();
  inpQuantidade.value = n
  buscar();
}

/**
 * Copia texto para a área de transferência do cliente
 * @param {string} texto - O texto a ser copiado
 * @returns {Promise<boolean>} - Retorna true se copiou com sucesso
 */
async function copiarParaAreaDeTransferencia(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch (erro) {
    console.error(erro);
    return false;
  }
}

function exibir(next = 0, intervalo = 0) {
  next = Number.parseInt(next);
  intervalo = Number.parseInt(intervalo);
  const frags = document.createDocumentFragment();
  for (let indice = next; indice <= (next + intervalo) && indice < 1114112; indice++) {
    const caractere = String.fromCodePoint(indice);
    const caractere0e = caractere + "\uFE0E";
    const caractere0f = caractere + "\uFE0F";
    frags.append(
      _.div(
        { className: "col-auto text-nowrap" },
        _.div(
          { className: "d-flex flex-column gap-1 p-2 bg-body-tertiary rounded-3" },
          _.div(
            { className: "font-monospace user-select-all" },
            indice
          ),
          _.div(
            { className: "d-flex gap-1" },
            cardn(caractere),
            cardn(caractere0e),
            cardn(caractere0f),
          )
        )
      )
    );
  }
  container.replaceChildren(frags);
}

function cardn(caractere) {
  return _.div(
    { className: "d-flex flex-column gap-1 p-2 bg-body rounded-3" },
    _.div(
      { className: "font-monospace user-select-all" },
      toUtf8HexJS(caractere)
    ),
    _.div(
      { className: "font-monospace user-select-all" },
      toUtf8Hex(caractere)
    ),
    botao(caractere)
  );
}

function botao(caractere) {
  return _.button(
    {
      className: "btn btn-sm btn-secondary rounded-3 border-0 px-3 btn-caracall",
      onclick: async () => {
        const copiado = await copiarParaAreaDeTransferencia(caractere);
        if (copiado) {
          ToastSimples(`Caractere "${caractere}" copiado!`);
        }
      }
    },
    _.span(
      { className: "fs-5 lh-1" },
      caractere
    )
  );
}

function toUtf8HexJS(str) {
  return [...str]
    .map(b => b.codePointAt().toString(16).padStart(4, "0"))
    .join("")
    .toUpperCase();
}

function toUtf8Hex(str) {
  return [...new TextEncoder().encode(str)]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

buscar();