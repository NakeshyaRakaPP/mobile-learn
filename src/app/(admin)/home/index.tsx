import { ActionButton, CardDompet, LoadingUi, TransactionList } from '@/components';
import { CARD_THEMES, DEFAULT_CARD_ACCENT, DEFAULT_CARD_THEME } from '@/constants/cardThemes';
import { formatRupiah, formatTanggalLengkap, formatTanggalTransaksi } from '@/lib/format';
import { supabase } from '@/lib/supabase';
import { useAppSelector } from '@/store/hooks';
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

export default function AdminHomeScreen() {
    const { user } = useAppSelector((state) => state.auth);
    const [loading, setLoading] = useState(false)
    const router = useRouter();
    const [dataDompet, setDataDompet] = useState<any[]>([])
    const [dataTransaksi, setDataTransaksi] = useState<any[]>([])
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
            if (error) throw error
            setDataDompet(data)
            console.log('Data dompet:', data);

            const { data: transaksi, error: errorTransaksi } = await supabase
                .from('transaksi')
                .select('*, dompet(name)')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(5)
            if (errorTransaksi) throw errorTransaksi
            setDataTransaksi(transaksi)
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

    const totalSaldo = dataDompet.reduce(
        (total, item) => total + (Number(item.balance) || 0),
        0
    )

    const onDetailTransaksi = (item: any) => {
        Alert.alert(
            item.title,
            [
                `Dompet: ${item.dompet?.name ?? '-'}`,
                `Tanggal: ${formatTanggalLengkap(item.created_at)}`,
                `Nominal: ${item.type === 'in' ? '+' : '-'}${formatRupiah(Number(item.amount) || 0)}`,
                `Status: ${item.status}`,
            ].join('\n')
        )
    }

    return (
        <ScrollView>
            <View className='p-2 bg-white'>
                <LoadingUi visible={loading}/>

                <CardDompet
                    saldo={totalSaldo}
                    namaDompet="TOTAL SALDO TERGABUNG"
                    nomorKartu="T001"
                    theme={DEFAULT_CARD_THEME}
                    accentColor={DEFAULT_CARD_ACCENT.color}
                />

                <View className="flex-row gap-3 py-5">
                    <ActionButton
                        type="cash-in"
                        onPress={() => router.push({ pathname: '/(admin)/transaksi', params: { type: 'in' } })}
                    />
                    <ActionButton
                        type="cash-out"
                        onPress={() => router.push({ pathname: '/(admin)/transaksi', params: { type: 'out' } })}
                    />
                </View>

                <View className='flex gap-2 flex-row justify-between py-4'>
                    <View>
                        <Text className='text-[18px] text-[#131B2E]'>Dompet Saya</Text>
                    </View>
                    <View>
                        <TouchableOpacity
                            onPress={() => router.push('/(admin)/dompet')}>
                            <Text className='text-[#3525CD]'>+ Tambah</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={cardWidth + CARD_GAP}
                    decelerationRate="fast"
                    contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16, gap: CARD_GAP }}
                >
                    {dataDompet.map((item) => (
                        <View key={item.id} style={{ width: cardWidth }}>
                            <CardDompet
                                saldo={Number(item.balance) || 0}
                                namaDompet={item.name}
                                nomorKartu={String(item.id ?? '').slice(-4).padStart(4, '0')}
                                theme={CARD_THEMES.find((t) => t.id === item.cardbackground) ?? DEFAULT_CARD_THEME}
                                accentColor={item.cardcolor || DEFAULT_CARD_ACCENT.color}
                            />
                        </View>
                    ))}
                </ScrollView>

                <View className='flex gap-2 flex-row justify-between py-4'>
                    <View>
                        <Text className='text-[18px] text-[#131B2E]'>Transaksi Terakhir</Text>
                    </View>
                    <View>
                        <TouchableOpacity
                            onPress={() => router.push('/(admin)/riwayat')}>
                            <Text className='text-[#3525CD]'>Lihat Semua</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {dataTransaksi.length === 0 ? (
                    <Text className='text-[14px] text-[#626262]'>Belum ada transaksi</Text>
                ) : (
                    <View className="gap-3">
                        {dataTransaksi.map((item) => (
                            <TransactionList
                                key={item.id}
                                title={item.title}
                                walletName={item.dompet?.name}
                                date={formatTanggalTransaksi(item.created_at)}
                                amount={Number(item.amount) || 0}
                                type={item.type === 'out' ? 'out' : 'in'}
                                status={item.status}
                                onPress={() => onDetailTransaksi(item)}
                            />
                        ))}
                    </View>
                )}
            </View>
        </ScrollView>
    );
}
