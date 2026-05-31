import { motion } from "framer-motion";

function TextareaField({ label, name, value, error, onChange, placeholder, required = false }) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
      >
        {label}
        {required && <span className="ml-1 text-sky-600 dark:text-cyan-300">*</span>}
      </label>
      <motion.textarea
        whileFocus={{ scale: 1.01 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="5"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full resize-none rounded-2xl border bg-white/85 px-4 py-3.5 text-slate-900 shadow-sm outline-none backdrop-blur transition duration-200 placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300 dark:focus:ring-cyan-400/15 ${
          error
            ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100 dark:border-rose-500/70"
            : "border-slate-200 dark:border-slate-700"
        }`}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          id={`${name}-error`}
          className="text-sm font-medium text-rose-600 dark:text-rose-300"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

export default TextareaField;
