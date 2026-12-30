import Elemento from "Elemento";

/** @param {...{navitem, tabpane}} filhos  */
export function NavTabs(...filhos) {

  const resultados = filhos.map(
    ({ navitem, tabpane }) => {

      const id = crypto.randomUUID();

      return [
        NavItem(
          {
            dataset: {
              bsToggle: "tab",
              bsTarget: `#${id}`
            }
          },
          navitem
        ),
        TabPane(
          { id: id },
          tabpane
        )
      ];
    }
  )

  return [
    Elemento.ul(
      {
        className: "nav nav-tabs",
        role: "tablist"
      },
      ...resultados.map(([no]) => no)
    ),
    Elemento.div(
      {
        className: "tab-content p-2 border-end border-start border-bottom"
      },
      ...resultados.map(([no, co]) => co)
    )
  ]
}

export function NavItem(props, ...filhos) {
  return Elemento.li(
    {
      className: "nav-item",
      role: "presentation",
    },
    Elemento.button(
      {
        type: "button",
        className: "nav-link py-1",
        role: "tab",
        ...props
      },
      ...filhos
    )
  )
}

export function TabPane(props, ...filhos) {
  return Elemento.div(
    {
      className: "tab-pane fade",
      role: "tabpanel",
      tabindex: 0,
      ...props
    },
    ...filhos
  )
}