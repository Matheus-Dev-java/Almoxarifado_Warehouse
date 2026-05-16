import { useState } from 'react'
import { atualizarQuantidade } from '../services/api'

function ItemTable({ itens, onEditar, onDeletar, onAtualizar }) {
  const [editandoQuantidade, setEditandoQuantidade] = useState(null)
  const [novaQuantidade, setNovaQuantidade] = useState('')

  function abrirEdicaoQuantidade(item) {
    setEditandoQuantidade(item.id)
    setNovaQuantidade(item.quantidadeEstoque)
  }

  async function salvarQuantidade(id) {
    try {
      await atualizarQuantidade(id, Number(novaQuantidade))
      setEditandoQuantidade(null)
      onAtualizar()
    } catch (error) {
      alert('Erro ao atualizar quantidade.')
    }
  }

  if (itens.length === 0) {
    return <p className="sem-dados">Nenhum item cadastrado.</p>
  }

  return (
    <div className="tabela-wrapper">
      <table className="tabela-itens">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Estoque</th>
            <th>Minimo</th>
            <th>Unidade</th>
            <th>Status</th>
            <th>Acoes</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item.id} className={item.abaixoDoMinimo ? 'linha-alerta' : ''}>
              <td>{item.id}</td>
              <td>{item.nome}</td>
              <td>{item.categoria}</td>
              <td>
                {editandoQuantidade === item.id ? (
                  <span className="edicao-quantidade">
                    <input
                      type="number"
                      min="0"
                      value={novaQuantidade}
                      onChange={(e) => setNovaQuantidade(e.target.value)}
                      className="input-quantidade"
                    />
                    <button className="btn-confirmar" onClick={() => salvarQuantidade(item.id)}>
                      OK
                    </button>
                    <button className="btn-cancelar-pequeno" onClick={() => setEditandoQuantidade(null)}>
                      X
                    </button>
                  </span>
                ) : (
                  <span onClick={() => abrirEdicaoQuantidade(item)} className="quantidade-clicavel" title="Clique para editar">
                    {item.quantidadeEstoque}
                  </span>
                )}
              </td>
              <td>{item.quantidadeMinima}</td>
              <td>{item.unidadeMedida || '-'}</td>
              <td>
                {item.abaixoDoMinimo ? (
                  <span className="badge-alerta">Critico</span>
                ) : (
                  <span className="badge-ok">Normal</span>
                )}
              </td>
              <td className="coluna-acoes">
                <button className="btn-editar" onClick={() => onEditar(item)}>
                  Editar
                </button>
                <button className="btn-deletar" onClick={() => onDeletar(item.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ItemTable