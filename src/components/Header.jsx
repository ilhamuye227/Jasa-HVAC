import { motion } from "framer-motion";

function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-base font-black tracking-tight text-white shadow-soft dark:bg-cyan-400 dark:text-slate-950">
          AC
        </div>
        <div>
          <p className="text-base font-bold leading-tight text-slate-950 dark:text-white">
            Esembe Amerta Mulya
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700 dark:text-cyan-300">
            Booking Online
          </p>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onToggleTheme}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-sky-200 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-200"
      >
        {isDarkMode ? "Mode Terang" : "Mode Gelap"}
      </motion.button>
    </header>
  );
}

export default Header;
