import NavBar from "../src/components/NavBar";
import Footer from "../src/components/Footer";
import Particle from "../src/components/Particle";
import { ThemeProvider } from "../src/contexts/ThemeContext";
import { useTranslation } from "../src/i18n/useTranslation";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/components/LanguageToggle/LanguageToggle.css";
import "../src/components/ThemeToggle/ThemeToggle.css";
import "../src/styles/App.css";
import "../src/styles/aboutStyles.css";
import "../src/styles/footerStyles.css";
import "../src/styles/homeStyles.css";
import "../src/styles/index.css";
import "../src/styles/navStyles.css";
import "../src/styles/projectsStyles.css";
import "../src/styles/resumeStyles.css";
import "../src/styles/style.css";

function MyApp({ Component, pageProps }) {
  const { copy } = useTranslation();

  return (
    <ThemeProvider>
      <a className="skip-link" href="#main-content">
        {copy.skipLink}
      </a>
      <div className="App">
        <Particle />
        <NavBar />
        <main id="main-content">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
