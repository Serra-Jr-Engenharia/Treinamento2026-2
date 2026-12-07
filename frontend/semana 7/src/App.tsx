import { useEffect, useState } from "react";

export default () => (
  <>
    <Header />
    <Main />
    <Footer />
  </>
);

const Header = () => (
  <header className="flex flex-row justify-start items-center pl-[24px] gap-[25px] h-[97px] pl-[64px] w-full bg-[#001830] text-[36px]">
    <span>Lista de receitas</span>
  </header>
);

const Main = () => (
  <main className="flex flex-col justify-start items-center h-full w-full gap-[32px] pt-[5%] pb-[5%]">
    <MenuReceita />
    <div className="flex flex-row justify-between w-[80%] h-[250px] flex-wrap gap-[24px]">
      <Receitas />
    </div>
  </main>
);

const MenuReceita = () => {
  return (
    <>
      <input
        className="text-[#000000] w-[80%] border-[2px] border-[#ff6600] rounded-[16px] p-[4px]"
        type="text"
        placeholder="Nome da receita"
      />
      <input
        className="text-[#000000] w-[80%] border-[2px] border-[#ff6600] rounded-[16px] p-[4px]"
        type="text"
        placeholder="Ingredientes"
      />
      <input
        className="text-[#000000] w-[80%] border-[2px] border-[#ff6600] rounded-[16px] p-[4px]"
        type="text"
        placeholder="Tempo de preparo"
      />
      <button
        className="text-[#ffffff] w-[20%] bg-[#ff6600] rounded-[16px] p-[12px]"
        type="button"
      >
        Adicionar
      </button>
    </>
  );
};
const Receitas = () => (
  <>
    <Receita
      nome="Miojo"
      ingr="Macarrão instantâneo, tempero e água"
      tempo="15 Minutos"
    />
    <Receita nome="Arroz" ingr="Arroz, alho, sal, água" tempo="20 Minutos" />
    <Receita
      nome="Feijão"
      ingr="Feijão, alho, sal, linguiça, água"
      tempo="30 minutos"
    />
    <Receita
      nome="Filé de boi"
      ingr="Filé de boi, sal, alho, tempero"
      tempo="10 minutos"
    />
  </>
);
const Receita = ({
  nome,
  ingr,
  tempo,
}: {
  nome: string;
  ingr: string;
  tempo: string;
}) => (
  <article className="flex flex-col justify-between items-center bg-[#ff6600] rounded-3xl w-[45%] h-[100px] text-[24px] p-[8px]">
    <p>{nome}</p>
    <small>{ingr}</small>
    <small>{tempo}</small>
  </article>
);

const Footer = () => (
  <footer className="flex justify-center items-center h-[83px] w-full bg-[#001830] font-medium">
    COPYRIGHT © 2026 - SERRA JUNIOR ENGENHARIA
  </footer>
);
