import type { Noticia } from "./WebNoticias";
import "../App.css";
const Noticias = ({ noticia }: { noticia: Noticia }) => {
  return (
    <div>
      <section className="flex h-full w-full flex-col overflow-hidden rounded border-2 border-purple-900">
        <h2 className="p-2 text-bold mb-3 text-xl bg-purple-900 text-white ">
          {noticia.title}
        </h2>
        <div className="flex flex-1 flex-col p-3">
          <div className="flex-1">
            <p className="line-clamp-6 py-2 text-gray-700">
              {noticia.meta_description}...
            </p>
          </div>
          <div>
            {noticia.category.map((categoria) => (
              <span
                key={categoria}
                className="mx-3 my-2 rounded px-2 py-1 text-gray-800"
                style={{
                  backgroundColor: `var(--categoria-${categoria}, var(--categoria-todos))`,
                }}
              >
                {categoria}
              </span>
            ))}
          </div>

          <a
            href={noticia.url}
            className=" w-full my-3 inline-block bg-purple-900 text-white p-3 rounded "
          >
            Noticia completa
          </a>
        </div>
      </section>
    </div>
  );
};

export default Noticias;
