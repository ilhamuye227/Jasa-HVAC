const WHATSAPP_NUMBER = "6281234433375";

export const createWhatsappMessage = ({ name, service, acType, brand, address }) => {
  return `━━━━━━━━━━━━━━━━━━
PEMESANAN JASA AC
━━━━━━━━━━━━━━━━━━

Nama Pelanggan:
${name}

Jenis Layanan:
${service}

Tipe AC:
${acType}

Merk AC:
${brand}

Alamat:
${address}

━━━━━━━━━━━━━━━━━━
Terima kasih telah menghubungi layanan AC kami.
━━━━━━━━━━━━━━━━━━`;
};

export const createWhatsappUrl = (formData) => {
  const message = createWhatsappMessage(formData);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
