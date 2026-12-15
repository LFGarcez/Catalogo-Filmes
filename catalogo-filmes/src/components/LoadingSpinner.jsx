function LoadingSpinner({ mensagem = "Carregando..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-4"
      role="status"
    >
      <div
        className="
          w-12 h-12
          border-4
          border-blue-200
          border-t-blue-800
          rounded-full
          animate-spin"
      >

      </div>

      <p className="text-slate-500">
        {mensagem}
      </p>

    </div>

  );
}

export default LoadingSpinner

