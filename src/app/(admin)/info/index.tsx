import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

const KONTEN: Record<string, { judul: string; isi: string[] }> = {
    about: {
        judul: 'About Us',
        isi: [
            'PAYNEX E-WALLET adalah aplikasi dompet digital untuk mengelola saldo dan mencatat transaksi Cash-In serta Cash-Out dalam satu tempat.',
            'Aplikasi ini dibuat sebagai tugas mata kuliah Mobile Programming dengan React Native (Expo) dan Supabase.',
        ],
    },
    syarat: {
        judul: 'Syarat dan Ketentuan',
        isi: [
            'Dengan menggunakan aplikasi ini, pengguna setuju untuk memberikan data yang benar saat mendaftar dan menjaga kerahasiaan kata sandi akunnya.',
            'Saldo yang tampil adalah catatan transaksi yang dimasukkan pengguna. Cash-Out hanya dapat dilakukan selama saldo dompet mencukupi.',
            'Pengguna bertanggung jawab penuh atas setiap transaksi yang tercatat pada akunnya.',
        ],
    },
    privasi: {
        judul: 'Kebijakan Privasi',
        isi: [
            'Data akun, dompet, dan transaksi pengguna disimpan di Supabase dan hanya digunakan untuk menjalankan fitur aplikasi.',
            'Aplikasi tidak membagikan data pengguna kepada pihak ketiga. Setiap pengguna hanya dapat melihat dompet dan transaksi milik akunnya sendiri.',
        ],
    },
};

export default function AdminInfoScreen() {
    const params = useLocalSearchParams<{ jenis?: string }>()
    const konten = KONTEN[params.jenis ?? 'about'] ?? KONTEN.about

    return (
        <ScrollView contentContainerClassName="p-4 bg-white">
            <Stack.Screen options={{ title: konten.judul }} />
            <View className="gap-3">
                {konten.isi.map((paragraf, index) => (
                    <Text key={index} className="text-[14px] leading-[22px] text-[#0A0A0A]">
                        {paragraf}
                    </Text>
                ))}
            </View>
        </ScrollView>
    );
}
