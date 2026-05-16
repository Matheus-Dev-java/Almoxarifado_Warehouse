import { useState, useEffect } from 'react'

const camposVazios = {
  nome: '',
  categoria: '',
  quantidadeEstoque: '',
  quantidadeMinima: '',
  unidadeMedida: '',
}

function ItemForm({ onSalvar, itemEditando, onCancelar }) {
  const [form, setForm] = useState(camposVazios)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (itemEditando) {
      setForm({
        nome: itemEditando.nome,
        categoria: itemEditando.categoria,
        quantidadeEstoque: itemEditando.quantidadeEstoque,
        quantidadeMinima: itemEditando.quantidadeMinima,
        unidadeMedida: itemEditando.unidadeMedida || '',
      })
    } else {
      setForm(camposVazios)
    }
  }, [itemEditando])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome || !form.categoria || form.quantidadeEstoque === '' || form.quantidadeMinima === '') {
      setErro('Preencha todos os campos obrigatorios.')
      return
    }
    setErro('')
    onSalvar({
      ...form,
      quantidadeEstoque: Number(form.quantidadeEstoque),
      quantidadeMinima: Number(form.quantidadeMinima),
    })
    setForm(camposVazios)
  }

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <h2>{itemEditando ? 'Editar Item' : 'Cadastrar Item'}</h2>

      {erro && <p className="form-erro">{erro}</p>}

      <div className="form-group">
        <label>Nome *</label>
        <input name="nome" value={form.nome} onChange={handleChange} placeholder="Ex: Papel A4" />
      </div>

      <div className="form-group">
        <label>Categoria *</label>
        <input name="categoria" value={form.categoria} onChange={handleChange} placeholder="Ex: Papelaria" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Qtd. em Estoque *</label>
          <input
            name="quantidadeEstoque"
            type="number"
            min="0"
            value={form.quantidadeEstoque}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Qtd. Minima *</label>
          <input
            name="quantidadeMinima"
            type="number"
            min="0"
            value={form.quantidadeMinima}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Unidade</label>
          <input name="unidadeMedida" value={form.unidadeMedida} onChange={handleChange} placeholder="Ex: un, cx, kg" />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primario">
          {itemEditando ? 'Salvar Alteracoes' : 'Cadastrar'}
        </button>
        {itemEditando && (
          <button type="button" className="btn-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default ItemForm