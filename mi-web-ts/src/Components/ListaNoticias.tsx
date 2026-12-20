import Noticias from "./Noticias";

const ListaNoticias = () => {
  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        <Noticias></Noticias>
      </ul>
    </div>
  );
};

export default ListaNoticias;
