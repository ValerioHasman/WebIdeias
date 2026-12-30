import Elemento from "Elemento";
import BaseContexto from "./MenuContextoClasses/BaseContexto.js";

/**
 * @param {HTMLElement} container
 * @param {string} alvos 
 */
export function aplicarMenuGenerico(alvoAtivador, ...objetosDeMenu) {

  const alvo = alvoContextMenu();

  const recipiente = Elemento.div(
    { className: BaseContexto.classNameMenu() },
    Elemento.div(
      { className: "list-group" },
      ...objetosDeMenu.map(
        obj => {
          if (obj instanceof BaseContexto)
            return obj.botao();
        }
      ),
    )
  );

  aplicarAncoraPopOverContext(
    alvo,
    recipiente
  )

  alvoAtivador.addEventListener(
    "contextmenu",
    (ev) => {
      ev.preventDefault();
      console.log(ev)
      recipiente.showPopover();
      alvo.style.left = `${ev.clientX}px`;
      alvo.style.top = `${ev.clientY}px`;
    }
  );

  recipiente.addEventListener(
    "contextmenu",
    (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    }
  );

  recipiente.addEventListener(
    "fechar-menu-contexto",
    () => recipiente.hidePopover()
  );

  document.body.append(recipiente, alvo);

}


/**
 * @param {HTMLElement} divAtivadora
 * @param {HTMLElement} recipiente
 */
export function aplicarAncoraPopOverContext(divAtivadora, recipiente) {
  const id = crypto.randomUUID();

  divAtivadora.setAttribute('popovertarget', id);
  divAtivadora.style.setProperty("anchor-name", `--${id}`);
  divAtivadora.popoverTargetAction = "show";

  recipiente.classList.add("popover-context-menu-on", "ancorado-context-menu-ao-botao");
  recipiente.id = id;
  recipiente.popover = "hint";
  recipiente.style.setProperty("position-anchor", `--${id}`);

  return [
    divAtivadora,
    recipiente
  ];
}


function alvoContextMenu() {
  const div = document.createElement("div");
  div.className = "alvo-context-menu";
  return div;
}
