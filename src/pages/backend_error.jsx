import { Link } from "react-router-dom";

function BackendError() {
  return (
    <div className="flex min-h-[calc(100vh-90px)] w-full items-center justify-center bg-white">
      <div className="max-w-[500px] text-center">
        <h2 className="mb-4 text-2xl font-medium text-heading">
          Serveur temporairement indisponible
        </h2>
        <p className="mb-8 text-base leading-normal text-muted">
          Nous rencontrons actuellement un problème technique. Veuillez
          réessayer plus tard.
        </p>

        <Link
          to="/user/12"
          className="inline-block rounded-[5px] bg-primary px-6 py-3 text-sm font-medium text-white no-underline transition-colors duration-200 ease-in-out hover:bg-primary-hover"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

export default BackendError;
