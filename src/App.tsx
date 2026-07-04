import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <>
      <Header />

      <main>
        <HomePage />
      </main>

      <Footer />
    </>
  );
}

export default App;
