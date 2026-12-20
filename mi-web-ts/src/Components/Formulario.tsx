import ListaNoticias from "./ListaNoticias";

const Formulario = () => {
  return (
    <div >
      <div className="flex justify-evenly">
        <div className="">
          <label htmlFor="Actualidad">Actualidad</label>
          <select
            id="Actualidad"
            name="Actualidad"
            className=" border-2 rounded p-2 m-2 border-gray-600 text-gray-600 bg-gray-300 "
            defaultValue=""
          >
            <option value="">Todos</option>
            <option value="breaking">Ultima hora</option>
            <option value="domestic">Nacionles</option>
            <option value="top">Destacadas</option>
            <option value="politics">Politica</option>
            <option value="crime">Policiales</option>
          </select>
        </div>
        <div>
          <label htmlFor="Temas">Temas</label>
          <select
            id="Temas"
            name="Temas"
            className=" border-2 rounded p-2 m-2 border-gray-600 text-gray-600 bg-gray-300x bg-gray-300"
            defaultValue=""
          >
            <option value="">Todos</option>
            <option value="business">Negocios</option>
            <option value="education">Educacion</option>
            <option value="entertainment">Entretenimiento</option>
            <option value="food">Comida</option>
            <option value="health">Salud</option>
            <option value="science">Ciencia</option>
            <option value="sport">Deportes</option>
            <option value="technology">Tecnologia</option>
            <option value="tourism">Turismo</option>
            <option value="environment">Medio Ambiente</option>
            <option value="lifestyle">Estilo de vida</option>
            <option value="other">Otros</option>
          </select>
        </div>
      </div>

      <ListaNoticias></ListaNoticias>
    </div>
  );
};

export default Formulario;
