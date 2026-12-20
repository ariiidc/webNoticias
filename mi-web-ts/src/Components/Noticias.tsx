const Noticias = () => {
  return (
    <div>
      <section className="bg-gray-400 rounded   w-fit">
        <img width="75" className=" overflow-hidden"></img>
        <div className="p-3">
          <h2 className="text-gray-800">Titulo</h2>
          <p className="text-gray-700">Noticia</p>
          <a className=" w-full mt-3 inline-block bg-purple-900 text-white p-3 rounded ">
            Noticia completa
          </a>
        </div>
      </section>
    </div>
  );
};

export default Noticias;
