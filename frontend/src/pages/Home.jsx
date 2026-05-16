import { useState, useEffect } from 'react'
import ItemForm from '../components/ItemForm'
import ItemTable from '../components/ItemTable'
import EstoqueAlerta from '../components/EstoqueAlerta'
import { listarItens, cadastrarItem, atualizarItem, deletarItem, listarAbaixoDoMinimo } from '../services/api'

function Home() {
  const [itens, setItens] = useState([])
  const [itensAlerta, setItensAlerta] = useState([])
  const [itemEditando, setItemEditando] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    carregarDados()
  }, [])

  async function carregarDados() {
    try {
      setCarregando(true)
      const [resItens, resAlerta] = await Promise.all([listarItens(), listarAbaixoDoMinimo()])
      setItens(resItens.data)
      setItensAlerta(resAlerta.data)
      setErro('')
    } catch (error) {
      setErro('Nao foi possivel carregar os dados. Verifique se o backend esta rodando.')
    } finally {
      setCarregando(false)
    }
  }

  async function handleSalvar(dados) {
    try {
      if (itemEditando) {
        await atualizarItem(itemEditando.id, dados)
        setItemEditando(null)
      } else {
        await cadastrarItem(dados)
      }
      carregarDados()
    } catch (error) {
      alert('Erro ao salvar item.')
    }
  }

  async function handleDeletar(id) {
    if (!window.confirm('Deseja excluir este item?')) return
    try {
      await deletarItem(id)
      carregarDados()
    } catch (error) {
      alert('Erro ao excluir item.')
    }
  }

  function handleEditar(item) {
    setItemEditando(item)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelar() {
    setItemEditando(null)
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Controle de Almoxarifado</h1>
        <p>Gerencie o estoque de materiais do setor</p>
      </header>

      <EstoqueAlerta itens={itensAlerta} />

      <section className="secao-form">
        <ItemForm onSalvar={handleSalvar} itemEditando={itemEditando} onCancelar={handleCancelar} />
      </section>

      <section className="secao-tabela">
        <div className="secao-header">
          <h2>Itens em Estoque</h2>
          <button className="btn-atualizar" onClick={carregarDados}>
            Atualizar
          </button>
        </div>

        {erro && <p className="erro-global">{erro}</p>}

        {carregando ? (
          <p className="carregando">Carregando...</p>
        ) : (
          <ItemTable itens={itens} onEditar={handleEditar} onDeletar={handleDeletar} onAtualizar={carregarDados} />
        )}
      </section>
    </main>
  )
}

export default Home