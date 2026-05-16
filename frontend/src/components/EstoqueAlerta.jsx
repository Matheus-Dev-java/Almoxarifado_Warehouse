function EstoqueAlerta({ itens }) {
  if (itens.length === 0) {
    return null
  }

  return (
    <div className="alerta-box">
      <h3>Itens Abaixo do Minimo ({itens.length})</h3>
      <ul>
        {itens.map((item) => (
          <li key={item.id}>
            <strong>{item.nome}</strong> — Estoque: {item.quantidadeEstoque} | Minimo: {item.quantidadeMinima}{' '}
            {item.unidadeMedida || ''}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EstoqueAlerta