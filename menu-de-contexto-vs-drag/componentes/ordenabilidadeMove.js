import Elemento from "Elemento";
import { modulados, propriedades } from "../modulador.js";

/** @param {HTMLElement} container */
export function ordenabilizar(container, alvos) {

  const lis = Array.from(container.querySelectorAll("li"));

  const divColocacao = Elemento.div(
    {
      className: "ponto-colocacao-ordem"
    }
  );

  /** @type {HTMLElement} */
  let arrastando = null;
  let arrastandoclone = null;

  for (const li of lis) {

    li.addEventListener(
      "mousedown",
      event => {
        if (!arrastando) {
          arrastando = li;
          arrastandoclone = li.cloneNode(true);
          arrastandoclone.style.backgroundColor = "var(--bs-tertiary-bg)";
          arrastandoclone.style.position = "fixed";
          arrastandoclone.style.pointerEvents = "none";
          arrastandoclone.style.top = `${event.pageY}px`;
          arrastandoclone.style.left = `${event.pageX}px`;
          document.body.append(arrastandoclone);

          document.addEventListener("mouseup", limpar);
        }
      }
    );


    li.addEventListener(
      "mousemove",
      event => {
        if (arrastando) {

          arrastandoclone.style.top = `${event.pageY}px`;
          arrastandoclone.style.left = `${event.pageX}px`;

          for (const prop of propriedades) {
            modulados[prop] = event[prop];
          }

          const depoisDaMetade = (event.offsetX > (li.offsetWidth / 2));

          if (depoisDaMetade) {
            li.insertAdjacentElement(
              "afterend",
              divColocacao
            );
          } else {
            li.insertAdjacentElement(
              "beforebegin",
              divColocacao
            );
          }
        }
      }
    );

    function limpar() {
      document.removeEventListener("mouseup", limpar)
      divColocacao.insertAdjacentElement(
        "afterend",
        arrastando
      );
      divColocacao.remove();

      arrastando = null;
      arrastandoclone.remove();
    }
  }

  return container;
}

