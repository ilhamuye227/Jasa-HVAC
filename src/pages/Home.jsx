import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import ServiceForm from "../components/ServiceForm.jsx";

function Home({ isDarkMode, onToggleTheme }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.22),transparent_34%),linear-gradient(135deg,#f8fafc_0%,#e0f2fe_48%,#ffffff_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_32%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#082f49_100%)]" />
      </div>

      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 pt-3 sm:px-8 sm:pt-8">
        <ServiceForm />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default Home;
