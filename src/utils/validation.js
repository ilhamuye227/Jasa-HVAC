export const validateBookingForm = ({ name, service, acType, brand, address }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Nama pelanggan wajib diisi.";
  } else if (name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }

  if (!service) {
    errors.service = "Pilih jenis layanan.";
  }

  if (!acType) {
    errors.acType = "Pilih tipe AC.";
  }

  if (!brand) {
    errors.brand = "Pilih merk AC.";
  }

  if (!address.trim()) {
    errors.address = "Alamat wajib diisi.";
  } else if (address.trim().length < 10) {
    errors.address = "Alamat minimal 10 karakter agar teknisi mudah menemukan lokasi.";
  }

  return errors;
};
