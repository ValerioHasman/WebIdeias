export default class BaseContexto {

  className = "list-group-item list-group-item-action border-0 rounded-3 d-flex text-body";

  constructor(obj) {
    const i = document.createElement("i");
    i.className = `me-2 ${obj.icone}`;
    this.icone = i;
    this.nome = obj.nome;
  }

  static classNameMenu() {
    return "bg-body p-1 border border-secondary border-opacity-10 rounded-3 shadow text-nowrap";
  }
}