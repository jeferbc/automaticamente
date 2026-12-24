"use client";

export default function Error({ reset }) {
  return (
    <main className="legal">
      <h1>Algo salió mal</h1>
      <p>No pudimos cargar la página. Inténtalo de nuevo.</p>
      <button type="button" className="btn" onClick={() => reset()}>Reintentar</button>
    </main>
  );
}
