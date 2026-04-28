import { Link } from "react-router-dom";

function Error() {
  return (
    <div className="flex min-h-[calc(100vh-90px)] h-full w-full items-center justify-center bg-white">
      <div className="max-w-[500px] text-center">
        <div className="mb-6 text-[96px] font-bold text-primary">404</div>
        <h1 className="mb-4 text-2xl font-medium text-heading">
          Utilisateur introuvable
        </h1>
        <p className="mb-8 text-base leading-normal text-muted">
          L’utilisateur demandé n’existe pas ou n’est pas autorisé.
        </p>
        <Link
          to="/user/12"
          className="inline-block rounded-[5px] bg-primary px-6 py-3 text-sm font-medium text-white no-underline transition-colors duration-200 ease-in-out hover:bg-primary-hover"
        >
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}

export default Error;
