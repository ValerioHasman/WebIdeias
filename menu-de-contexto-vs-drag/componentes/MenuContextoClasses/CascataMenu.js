import Elemento from "Elemento";
import BaseContexto from "./BaseContexto.js";
import { aplicarAncoraPopOverContext } from "../MenuContexto.js";

export default class CascataMenu extends BaseContexto {
  constructor(obj, ...itens) {
    super(obj);
    this.itens = itens;
  }

  botao() {

    const container = Elemento.div(
      { className: BaseContexto.classNameMenu() },
      ...this.itens.map(item => item.botao())
    )

    return Elemento.Fragment(
      ...aplicarAncoraPopOverContext(
        Elemento.button(
          {
            className: this.className,
            onmouseenter: (e) => {
              const botao = e.currentTarget;
              setTimeout(
                () => {
                  if (botao.matches(':hover')) {
                    container.showPopover();
                  }
                },
                500
              );
            }
          },
          this.icone,
          Elemento.span({}, this.nome),
          Elemento.span(
            { className: "ms-auto" },
            Elemento.i({ className: "ms-3 bi bi-chevron-right" })
          )
        ),
        container
      )
    );
  }
}