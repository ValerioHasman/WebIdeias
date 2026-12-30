import { frases } from "./frases.js";
import AtivadorMenu from "./MenuContextoClasses/AtivadorMenu.js";
import CascataMenu from "./MenuContextoClasses/CascataMenu.js";

let frag = 7;

const subs = frases.slice(0, frag)
  .map(
    (nome, indice) =>
    (
      {
        nome,
        frases: frases.slice((indice + 1) * frag, ((indice + 1) * frag) + frag++)
      }
    )
  );

export function maisMenus() {
  return new CascataMenu(
    {
      icone: "bi bi-eye",
      nome: "Exibir Lista"
    },
    ...subs.map(
      sub => (
        new CascataMenu(
          {
            icone: "bi bi-list-stars",
            nome: sub.nome
          },
          ...sub.frases.map(
            fr => (
              new AtivadorMenu(
                {
                  icone: "bi bi-box",
                  nome: fr
                },
                () => { }
              )
            )
          )
        )
      )
    )
  );
}