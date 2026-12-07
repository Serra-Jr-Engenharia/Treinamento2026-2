import { useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'

interface Receita {
  id: number
  nome: string
  ingredientes: string
  tempoPreparo: string
}

const receitasIniciais: Receita[] = [
  {
    id: 1,
    nome: 'Miojo',
    ingredientes: 'Macarrão instantâneo, tempero e água',
    tempoPreparo: '15 Minutos',
  },
  {
    id: 2,
    nome: 'Arroz',
    ingredientes: 'Arroz, alho, sal, água',
    tempoPreparo: '20 Minutos',
  },
  {
    id: 3,
    nome: 'Feijão',
    ingredientes: 'Feijão, alho, sal, linguiça, bacon, água',
    tempoPreparo: '30 Minutos',
  },
  {
    id: 4,
    nome: 'Filé de boi',
    ingredientes: 'Filé de boi, óleo, sal, alho, tempero',
    tempoPreparo: '10 Minutos',
  },
]

function App() {
  const [receitas, setReceitas] = useState<Receita[]>(receitasIniciais)
  const [nome, setNome] = useState<string>('')
  const [ingredientes, setIngredientes] = useState<string>('')
  const [tempoPreparo, setTempoPreparo] = useState<string>('')

  function handleNomeChange(event: ChangeEvent<HTMLInputElement>): void {
    setNome(event.target.value)
  }

  function handleIngredientesChange(event: ChangeEvent<HTMLInputElement>): void {
    setIngredientes(event.target.value)
  }

  function handleTempoPreparoChange(event: ChangeEvent<HTMLInputElement>): void {
    setTempoPreparo(event.target.value)
  }

  function handleAdicionarReceita(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()

    const nomeLimpo = nome.trim()
    const ingredientesLimpos = ingredientes.trim()
    const tempoLimpo = tempoPreparo.trim()

    if (!nomeLimpo || !ingredientesLimpos || !tempoLimpo) {
      return
    }

    const novaReceita: Receita = {
      id: Date.now(),
      nome: nomeLimpo,
      ingredientes: ingredientesLimpos,
      tempoPreparo: tempoLimpo,
    }

    setReceitas([...receitas, novaReceita])
    setNome('')
    setIngredientes('')
    setTempoPreparo('')
  }

  function handleRemoverReceita(id: number): void {
    setReceitas(receitas.filter((receita) => receita.id !== id))
  }

  return (
    <div className="pagina">
      <header className="cabecalho">
        <div className="container">
          <h1 className="titulo">Lista de Receitas</h1>
        </div>
      </header>

      <main className="conteudo">
        <div className="container">
          <form className="formulario" onSubmit={handleAdicionarReceita}>
            <input
              className="campo"
              type="text"
              placeholder="Nome da Receita"
              value={nome}
              onChange={handleNomeChange}
            />
            <input
              className="campo"
              type="text"
              placeholder="Ingredientes"
              value={ingredientes}
              onChange={handleIngredientesChange}
            />
            <input
              className="campo"
              type="text"
              placeholder="Tempo de Preparo"
              value={tempoPreparo}
              onChange={handleTempoPreparoChange}
            />
            <button className="botao-adicionar" type="submit">
              Adicionar
            </button>
          </form>

          <section className="lista-receitas">
            {receitas.map((receita) => (
              <article className="card-receita" key={receita.id}>
                <div className="card-conteudo">
                  <h2 className="card-nome">{receita.nome}</h2>
                  <p className="card-texto">{receita.ingredientes}</p>
                  <p className="card-texto">{receita.tempoPreparo}</p>
                </div>

                <button
                  className="botao-remover"
                  type="button"
                  aria-label={`Remover ${receita.nome}`}
                  onClick={() => handleRemoverReceita(receita.id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
                  </svg>
                </button>
              </article>
            ))}
          </section>
        </div>
      </main>

      <footer className="rodape">
        <p className="rodape-texto">
          COPYRIGHT Ⓒ 2026 - SERRA JUNIOR ENGENHARIA
        </p>
      </footer>
    </div>
  )
}

export default App
