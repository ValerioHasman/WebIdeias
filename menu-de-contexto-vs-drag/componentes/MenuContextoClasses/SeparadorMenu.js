import BaseContexto from "./BaseContexto.js";

export default class SeparadorMenu extends BaseContexto {

  constructor() {
    super({});
  }

  botao() {
    const hr = document.createElement("hr");
    hr.classList.add("m-1");
    return hr;
  }
}