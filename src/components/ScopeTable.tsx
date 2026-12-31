import { priceLens, scope } from '../content/pricelens'

export function ScopeTable() {
  return (
    <>
      <table className="scope-table">
        <caption className="visually-hidden">Size of the PriceLens local catalog</caption>
        <tbody>
          {scope.map(row => (
            <tr key={row.measure}>
              <th scope="row">{row.measure}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{priceLens.scopeNote}</p>
    </>
  )
}
