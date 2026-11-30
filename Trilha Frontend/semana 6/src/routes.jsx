import { BrowserRouter, Route, Routes } from "react-router";
import  Filmes  from "./filmes/index";
import  Membros from "./Membros/index";

export default function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Membros />}/>
                <Route path="/filme" element={<Filmes />}/>
            </Routes>
        </BrowserRouter>
        );
    
}