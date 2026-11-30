const formatJam = (date: Date) =>
    date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

/** Format ringkas untuk daftar transaksi: "Hari ini, 14:30" / "Kemarin, 09:15" / "28 Nov, 09:15" */
export function formatTanggalTransaksi(iso: string): string {
    const date = new Date(iso);
    const now = new Date();

    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const selisihHari = Math.round((startOfDay(now) - startOfDay(date)) / 86400000);

    if (selisihHari === 0) return `Hari ini, ${formatJam(date)}`;
    if (selisihHari === 1) return `Kemarin, ${formatJam(date)}`;

    const tanggal = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    return `${tanggal}, ${formatJam(date)}`;
}

/** Format lengkap untuk detail transaksi: "30 November 2026, 14:30" */
export function formatTanggalLengkap(iso: string): string {
    return new Date(iso).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export const formatRupiah = (value: number) =>
    'Rp ' + value.toLocaleString('id-ID', { maximumFractionDigits: 0 });
