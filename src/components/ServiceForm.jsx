import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { acTypes } from "../data/acTypes.js";
import { brands } from "../data/brands.js";
import { services } from "../data/services.js";
import { createWhatsappUrl } from "../utils/whatsapp.js";
import { validateBookingForm } from "../utils/validation.js";
import InputField from "./InputField.jsx";
import SelectField from "./SelectField.jsx";
import TextareaField from "./TextareaField.jsx";

const initialFormData = {
  name: "",
  service: "",
  acType: "",
  brand: "",
  address: "",
};

const fieldLabels = {
  name: "Nama Pelanggan",
  service: "Jenis Layanan",
  acType: "Tipe AC",
  brand: "Merk AC",
  address: "Alamat",
};

function ServiceForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const completedFields = useMemo(() => {
    return Object.values(formData).filter((value) => value.trim()).length;
  }, [formData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateBookingForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast("Lengkapi data pemesanan terlebih dahulu.", "error");
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      window.open(createWhatsappUrl(formData), "_blank", "noopener,noreferrer");
      showToast("Pesanan siap dikirim melalui WhatsApp.");
      setIsSubmitting(false);
    }, 700);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    showToast("Form berhasil dikosongkan.");
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            className={`fixed right-4 top-4 z-50 max-w-[calc(100vw-2rem)] rounded-2xl border px-4 py-3 text-sm font-semibold shadow-premium backdrop-blur md:right-8 md:top-8 ${
              toast.type === "error"
                ? "border-rose-200 bg-rose-50/95 text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/90 dark:text-rose-200"
                : "border-cyan-200 bg-cyan-50/95 text-cyan-800 dark:border-cyan-400/40 dark:bg-cyan-950/90 dark:text-cyan-100"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="rounded-3xl border border-white/75 bg-white/70 p-6 shadow-premium backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/60 sm:p-8"
        >
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-700 dark:text-cyan-300">
            Pemesanan Cepat
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl">
            Jadwalkan layanan Pemesanan Jasa Dengan Cepat melalui Web ini.
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
            Isi kebutuhan layanan, sistem akan membuat pesan WhatsApp profesional
            yang siap dikirim ke admin.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {Object.entries(fieldLabels).map(([key, label], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 + index * 0.05 }}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-950/45"
              >
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {label}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700">
                  <span
                    className={`block h-2.5 w-2.5 rounded-full transition ${
                      formData[key].trim() ? "bg-cyan-400" : "bg-transparent"
                    }`}
                  />
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-7 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              animate={{ width: `${(completedFields / 5) * 100}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-sky-600 to-cyan-400"
            />
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="rounded-3xl border border-white/75 bg-white/80 p-5 shadow-premium backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/70 sm:p-8"
          noValidate
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <InputField
                label="Nama Pelanggan"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>

            <SelectField
              label="Jenis Layanan"
              name="service"
              value={formData.service}
              onChange={handleChange}
              error={errors.service}
              options={services}
              placeholder="Pilih jenis layanan"
              required
            />

            <SelectField
              label="Tipe AC"
              name="acType"
              value={formData.acType}
              onChange={handleChange}
              error={errors.acType}
              options={acTypes}
              placeholder="Pilih tipe AC"
              required
            />

            <div className="md:col-span-2">
              <SelectField
                label="Merk AC"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                error={errors.brand}
                options={brands}
                placeholder="Pilih merk AC"
                required
              />
            </div>

            <div className="md:col-span-2">
              <TextareaField
                label="Alamat"
                name="address"
                value={formData.address}
                onChange={handleChange}
                error={errors.address}
                placeholder="Masukkan alamat lengkap"
                required
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className="flex min-h-12 flex-1 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-700 to-cyan-500 px-6 py-3 text-center font-bold text-white shadow-soft transition hover:from-sky-600 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                    className="h-4 w-4 rounded-full border-2 border-white/35 border-t-white"
                  />
                  Memproses
                </span>
              ) : (
                "Kirim Pesanan"
              )}
            </motion.button>

            <motion.button
              type="button"
              onClick={handleReset}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="min-h-12 rounded-2xl border border-slate-200 bg-white px-6 py-3 font-bold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-200"
            >
              Reset Form
            </motion.button>
          </div>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default ServiceForm;
