import { CardDompet, LoadingUi, MyButton, MyTextInput } from '@/components';
import { CARD_THEMES, DEFAULT_CARD_ACCENT, DEFAULT_CARD_THEME } from '@/constants/cardThemes';
import { supabase } from '@/lib/supabase';
import { useAppSelector } from '@/store/hooks';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';

export default function AdminTransaksiScreen() {
    const { user } = useAppSelector((state) => state.auth)
    const params = useLocalSearchParams<{ type?: string }>()
    const type = params.type === 'out' ? 'out' : 'in'
    const isCashIn = type === 'in'

    const [dataDompet, setDataDompet] = useState<any[]>([])
    const [dompetTerpilih, setDompetTerpilih] = useState<any>(null)
    const [nominal, setNominal] = useState('')
    const [keterangan, setKeterangan] = useState('')
    const [loading, setLoading] = useState(false)

    const router = useRouter()
    const { width } = useWindowDimensions()
    const CARD_GAP = 12
    const cardWidth = width * 0.70

    const onLoadData = async () => {
        if (!user) return
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('dompet')
                .select()
                .eq('user_id', user.id)
                .order('id', { ascending: true })
            if (error) throw error
            setDataDompet(data)
            if (data.length > 0) {
                setDompetTerpilih((sebelumnya: any) =>
                    data.find((item: any) => item.id === sebelumnya?.id) ?? data[0]
                )
            }
        } catch (error: any) {
            console.log('Error saat load data:', error);
        } finally {
            setLoading(false)
        }
    }

    useFocusEffect(
        useCallback(() => {
            onLoadData()
        }, [user])
    )

    // ambil angka saja dari input nominal
    const onChangeNominal = (text: string) => {
        setNominal(text.replace(/[^0-9]/g, ''))
    }

    const onSimpanTransaksi = async () => {
        try {
            setLoading(true)
            if (!dompetTerpilih) {
                throw new Error('Pilih dompet terlebih dahulu')
            }
            const jumlah = Number(nominal) || 0
            if (jumlah < 1) {
                throw new Error('Nominal wajib diisi')
            }
            const saldoSekarang = Number(dompetTerpilih.balance) || 0
            if (!isCashIn && jumlah > saldoSekarang) {
                throw new Error('Saldo dompet tidak mencukupi')
            }

            const { error: errorTransaksi } = await supabase
                .from('transaksi')
                .insert([{
                    user_id: user?.id || 'xxxxxx',
                    dompet_id: dompetTerpilih.id,
                    type,
                    title: keterangan.trim() || (isCashIn ? 'Cash-In' : 'Cash-Out'),
                    amount: jumlah,
                    status: 'Berhasil'
                }])

            if (errorTransaksi) throw errorTransaksi

            const saldoBaru = isCashIn ? saldoSekarang + jumlah : saldoSekarang - jumlah
            const { error: errorDompet } = await supabase
                .from('dompet')
                .update({
                    balance: saldoBaru,
                    updated_at: new Date().toISOString()
                })
                .eq('id', dompetTerpilih.id)

            if (errorDompet) throw errorDompet

            Alert.alert(
                'Sukses',
                isCashIn ? 'Cash-In berhasil disimpan' : 'Cash-Out berhasil disimpan',
                [
                    { text: 'OK', onPress: () => router.dismissTo('/(admin)/home') },
                ],
                { cancelable: false }
            )
        } catch (error: any) {
            console.error('Error saat menyimpan transaksi:', error);
            Alert.alert('Error', error.message || 'Terjadi kesalahan saat menyimpan transaksi');
        } finally {
            setLoading(false)
        }
    }

    const onBatal = () => {
        if (router.canGoBack()) router.back()
    }

    return (
        <ScrollView contentContainerClassName="p-4 bg-white">
            <Stack.Screen options={{ title: isCashIn ? 'Cash-In' : 'Cash-Out' }} />
            <LoadingUi visible={loading}/>

            <Text className="text-[14px] font-semibold text-[#0A0A0A] mb-2">Pilih Dompet</Text>

            {dataDompet.length === 0 ? (
                <View>
                    <Text className="text-[14px] text-[#626262] mb-4">
                        Kamu belum punya dompet. Buat dompet dulu untuk mulai transaksi.
                    </Text>
                    <MyButton
                        text="Tambah Dompet"
                        btnType="Primary"
                        action={() => router.push('/(admin)/dompet')}
                    />
                </View>
            ) : (
                <View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        snapToInterval={cardWidth + CARD_GAP}
                        decelerationRate="fast"
                        contentContainerStyle={{ paddingVertical: 8, gap: CARD_GAP }}
                    >
                        {dataDompet.map((item) => {
                            const terpilih = item.id === dompetTerpilih?.id
                            return (
                                <Pressable
                                    key={item.id}
                                    onPress={() => setDompetTerpilih(item)}
                                    style={{
                                        width: cardWidth,
                                        borderWidth: 2,
                                        borderColor: terpilih ? '#1F41BB' : 'transparent',
                                        borderRadius: 22,
                                        padding: 2,
                                    }}
                                >
                                    <CardDompet
                                        saldo={Number(item.balance) || 0}
                                        namaDompet={item.name}
                                        nomorKartu={String(item.id ?? '').slice(-4).padStart(4, '0')}
                                        theme={CARD_THEMES.find((t) => t.id === item.cardbackground) ?? DEFAULT_CARD_THEME}
                                        accentColor={item.cardcolor || DEFAULT_CARD_ACCENT.color}
                                    />
                                </Pressable>
                            )
                        })}
                    </ScrollView>

                    <View className="mt-4">
                        <Text className="text-[14px] font-semibold text-[#0A0A0A] mb-2">Nominal</Text>
                        <MyTextInput
                            value={nominal}
                            onChangeText={onChangeNominal}
                            placeholder="0"
                            keyboardType="numeric"
                        />

                        <Text className="text-[14px] font-semibold text-[#0A0A0A] mb-2">Keterangan</Text>
                        <MyTextInput
                            value={keterangan}
                            onChangeText={setKeterangan}
                            placeholder={isCashIn ? 'Contoh: Top up e-wallet' : 'Contoh: Beli token listrik'}
                        />
                    </View>

                    <View className="flex-col gap-2 mt-4">
                        <MyButton
                            text={isCashIn ? 'Simpan Cash-In' : 'Simpan Cash-Out'}
                            btnType="Primary"
                            action={onSimpanTransaksi}
                        />
                        <MyButton
                            text="Batal"
                            btnType="Secondary"
                            action={onBatal}
                        />
                    </View>
                </View>
            )}
        </ScrollView>
    );
}
