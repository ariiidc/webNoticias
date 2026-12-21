import Formulario from "./Formulario";
import { useState, useEffect } from "react";
export type Noticia = {
  id: string;
  title: string;
  meta_description: string | null;
  url: string;
  category: string[];
};
const WebNoticias = () => {
  
  
  const [noticia, setNoticia] = useState<Noticia[]>([])
useEffect(()=>{
  consultarNoticias()
},[]) 
const consultarNoticias = async (categoria: string = "")=>{
 const filtro = categoria ? `&category=${encodeURIComponent(categoria)}` : "";
 const response= await fetch(`https://newsdata.io/api/2/news?apikey=pub_83efd64fd509428291b2577c35ad94b8&language=es${filtro}`)
 if(response.ok){
  const datos: { results: Noticia[] } = await response.json()
  setNoticia(datos.results);
 }
}
  return (
    <div>
      <main className="bg-gray-300 min-h-screen ">
        <section className="mx-5">
          <h2 className="text-center text-2xl text-gray-800">Noticias</h2>
          <Formulario noticia={noticia} consultarNoticias={consultarNoticias}></Formulario>
        </section>
      </main>
    </div>
  );
};

export default WebNoticias;
