import Link from "next/link";
import Header from "../containers/common/header";
import Footer from "../containers/layouts/sections/automaticamente/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="legal">
        <h1>No encontramos esta página</h1>
        <p>Es posible que el enlace haya cambiado o ya no exista.</p>
        <Link href="/" className="btn">Volver al inicio</Link>
      </main>
      <Footer />
    </>
  );
}
