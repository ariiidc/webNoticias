import Noticias from "./Noticias";
import type { Noticia } from "./WebNoticias";

const ListaNoticias = ({ noticia }: { noticia:  Noticia[] }) => {
  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 auto-rows-fr gap-4">
        {noticia.map((articulo)=>(
          <Noticias key={articulo.id} noticia={articulo}></Noticias>
        ))}
      </ul>
    </div> 
  );
};

export default ListaNoticias;
