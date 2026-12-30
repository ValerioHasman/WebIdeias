import Elemento from "Elemento";

/** @param {HTMLElement} container */
export function ordenabilizar(container, alvos) {

  /** @type {HTMLElement[]} */
  const lis = [];

  const divColocacao = Elemento.div(
    {
      className: "ponto-colocacao-ordem"
    }
  );

  /** @type {HTMLElement} */
  let arrastando = null;

  const executor = new Desacelerador(50);

  /**
   * @this HTMLElement
   * @param {DragEvent} event */
  function dragstart(event) {
    console.log(event)
    arrastando = event.target;
  }

  /**
   * @this HTMLElement
   * @param {DragEvent} event */
  function dragend(event) {
    event.preventDefault();
    const dosMeusItens = lis.some((li) => li === arrastando);
    if (dosMeusItens) {
      divColocacao.insertAdjacentElement(
        "afterend",
        arrastando
      );
    }
    divColocacao.remove();
    arrastando = null;
    if (dosMeusItens) {
      this.dispatchEvent(
        new Event(
          "ordenado",
          {
            bubbles: true
          }
        )
      )
    }
  }

  /**
   * @this HTMLElement
   * @param {DragEvent} event */
  function dragover(event) {
    event.preventDefault();
    executor.agendeExecucao(
      () => {
        if (arrastando) {
          const depoisDaMetade = (event.offsetX > (this.offsetWidth / 2));
          if (depoisDaMetade) {
            this.insertAdjacentElement(
              "afterend",
              divColocacao
            );
          } else {
            this.insertAdjacentElement(
              "beforebegin",
              divColocacao
            );
          }
        }
      }
    );
  }

  function instalar() {
    lis.push(
      ...Array.from(container.querySelectorAll(alvos))
    );
    for (const li of lis) {
      li.draggable = true;
      li.addEventListener("dragstart", dragstart);
      li.addEventListener("dragend", dragend);
      li.addEventListener("dragover", dragover);
    }
  }

  function desinstalar() {
    for (const li of lis) {
      li.draggable = false;
      li.removeEventListener("dragstart", dragstart);
      li.removeEventListener("dragend", dragend);
      li.removeEventListener("dragover", dragover);
    }
    lis.length = 0;
  }

  function restaurar() {
    desinstalar();
    instalar();
  }

  return {
    container,
    restaurar,
    desinstalar,
    instalar
  };
}

class Desacelerador {
  #intervalo;
  #funcao = () => { };
  #aberto = true;

  constructor(intervalo) {
    this.#intervalo = Number.parseInt(intervalo);
  }

  agendeExecucao(chamada) {
    this.#funcao = chamada;
    if (this.#aberto) {
      this.#aberto = false;
      setTimeout(
        () => {
          try {
            this.#funcao();
          }
          catch (err) { }
          finally {
            this.#aberto = true;
          }
        },
        this.#intervalo
      );
    }
  }
}