import { useState } from 'react'
import './App.css'
import Trashlogo from './iconamoon_trash-fill.png'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
interface Receita {
  nome: string
  ingredientes: string
  tempo: string
}

export default function App() {
  
    const [lista,setlista] = useState<Receita[]>([])

  function apagar(receita:Receita){
    const listaremovida = lista?.filter(list=> list !== receita)
    setlista(listaremovida)
  }
  function adicionar(receita:Receita){
    setlista(lista=> [...lista,receita])
  }
  return (
    <div className="flex flex-col justify-around items-center h-screen">
      <Header />
      <Form onadicionar={adicionar} />
      <div className=' grid grid-rows-2 grid-cols-2 gap-5' >
        {lista.map((r,index)=> (
          <Caixa key={index} receita={r} onapagar={apagar} />
        ))}
      </div>
      <Footer />
    </div>
  )
}
interface Caixaprop{
  receita: Receita,
  onapagar:(r:Receita) => void
}

export function Caixa({ receita, onapagar }: Caixaprop) {
  return (
    <div className='bg-orange-500 w-[588px] h-[91px] rounded-3xl flex justify-center items-center'>
      <ul className=' flex flex-col justify-around items-center w-[317px] h-[78px] '>
        <li className=' font-bold font-[poppins] text-[20px] text-amber-50'>{receita.nome}</li>
        <li className=' font-[poppins] text-[16px] text-amber-50'>{receita.ingredientes}</li>
        <li className=' font-[poppins] text-[16px] text-amber-50'>{receita.tempo}</li>
      </ul>
      <button className='justify-self-end-safe' onClick={() => onapagar(receita)}>
        <img src={Trashlogo}/>
      </button>
    </div>
  )
}
interface Formprop{
  onadicionar:(r:Receita) => void
}
export function Form({onadicionar}:Formprop){
  const [nome,setnome] = useState("")
  const [igr,setigr] = useState("")
  const [tempo,settempo] = useState("")

  return(
    <div className='flex flex-col justify-around items-center w-[1,153px] h-[271px]'>
      <form onSubmit={e => {
    e.preventDefault()
    onadicionar({ nome, ingredientes: igr, tempo })
    setnome('')
    setigr('')
    settempo('')
    }} 
    className='flex flex-col justify-around items-center w-[1,153px] h-[191pxpx] gap-5'>
        <input type="text" placeholder="Nome da receita" value={nome} className=' border border-orange-500 placeholder:font-[poppins] rounded-4xl w-[1153px] h-[48px] '
        onChange={e => setnome(e.target.value)} />
      <input type="text" placeholder="Ingredientes" value={igr} className='border border-orange-500 placeholder:font-[poppins] rounded-4xl h-[48px] w-[1153px] '
        onChange={e => setigr(e.target.value)} />
      <input type="text" placeholder="Tempo de preparo" value={tempo} className='border border-orange-500 placeholder:font-[poppins] rounded-4xl h-[48px] w-[1153px]'
        onChange={e => settempo(e.target.value)} />
        <button type='submit'  className='h-[48px] w-[266px] bg-orange-500  rounded-3xl font-bold font-[poppins] text-[24px] text-amber-50 flex justify-center items-center'>Adicionar</button>
      </form>
    
    </div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
  )
}

export function Header(){
  return(
    <header className="  font-bold font-[poppins] text-amber-50  bg-indigo-950 w-screen h-24.25 flex items-center gap-26.5  ">
      <h1 className="text-[36px] p-5 ">Lista de Receitas</h1>
    </header>
  )
}

export function Footer(){
  return(
    <footer className="  w-screen  font-medium flex items-center justify-center bg-indigo-950 h-20.75  text-amber-50 font-[poppins]">COPYRIGHT Ⓒ 2026 - SERRA JUNIOR ENGENHARIA</footer>
  )
}