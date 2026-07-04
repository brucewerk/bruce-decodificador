import Translator from "../components/translator/Translator";

function HomePage() {
  return (
    <section>
      <h2>BruCe - Decodificador</h2>

      <p>Digite um texto e acompanhe a codificação em tempo real.</p>

      <br />

      <Translator />
    </section>
  );
}

export default HomePage;
