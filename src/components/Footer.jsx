import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="mx-auto w-full max-w-6xl px-5 pb-8 pt-6 text-center sm:px-8"
    >
      <div className="rounded-3xl border border-white/70 bg-white/65 px-5 py-5 text-sm text-slate-600 shadow-sm backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/55 dark:text-slate-300">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          AC Service Care
        </p>
        <p className="mt-1">
          Layanan pemesanan servis AC profesional melalui WhatsApp.
        </p>
        <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs font-semibold text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
          Dibuat oleh Ilhamsupriadi
        </p>
      </div>
    </motion.footer>
  );
}

export default Footer;
