import Elemento from "Elemento";
import BaseContexto from "./BaseContexto.js";

export default class AtivadorMenu extends BaseContexto {
  constructor(obj, acao) {
    super(obj);
    this.acao = acao;
  }

  botao() {
    return Elemento.button(
      {
        className: this.className,
        onclick: (e) => {
          e.target.dispatchEvent(new CustomEvent('fechar-menu-contexto', { bubbles: true }));
          this.acao();
        }
      },
      this.icone,
      Elemento.span({className:"line-clamp-1-box word-break-all"}, this.nome),
      Elemento.span({ className: "mx-3" })
    )
  }

}