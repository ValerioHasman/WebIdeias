import Elemento, { moduloDeControle } from "Elemento";

export const propriedades = [
  "bubbles",
  "buttons",
  "cancelable",
  "clientX",
  "clientY",
  "composed",
  "fromElement",
  "layerX",
  "layerY",
  "offsetX",
  "offsetY",
  "pageX",
  "pageY",
  "relatedTarget",
  "returnValue",
  "screenX",
  "screenY",
  "sourceCapabilities",
  "srcElement",
  "target",
  "timeStamp",
  "toElement",
  "type",
  "view",
  "which",
  "x",
  "y",
];

class ObjetoModulosControles {
  constructor(propriedades = []) {
    for (const prop of propriedades) {

      let nomeInterno = `_${prop}`;

      const [valor, defineValor] = moduloDeControle(val => val, "");

      this[nomeInterno] = valor;

      Object.defineProperty(
        this,
        prop,
        {
          get: () => {
            return this[nomeInterno];
          },
          set: (valor) => {
            defineValor(valor);
          },
          enumerable: true,
          configurable: true
        }
      );
    }
  }
}

export const modulados = new ObjetoModulosControles(propriedades);


document.body.append(
  Elemento.div(
    { className: "d-flex flex-wrap text-break gap-1 bg-body-tertiary" },
    ...propriedades.map(
      (prop) => (
        Elemento.div(
          {
            className: "col-1 bg-body p-1"
          },
          prop,
          Elemento.br(),
          modulados[prop]
        )
      )
    )
  )
);
