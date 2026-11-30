import { LoadingUi, TransactionList } from '@/components';
import { formatRupiah, formatTanggalLengkap, formatTanggalTransaksi } from '@/lib/format';
import { supabase } from '@/lib/supabase';
import { useAppSelector } from '@/store/hooks';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

export default function AdminRiwayatScreen() {
    const { user } = useAppSelector((state) => state.auth);
    const [loading, setLoading] = useState(false)
    const [dataTransaksi, setDataTransaksi] = useState<any[]>([])

    const onLoadData = async () => {
        if (!user) return
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('transaksi')
                .select('*, dompet(name)')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
            if (error) throw error
            setDataTransaksi(data)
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
            <View className='p-4 bg-white'>
                <LoadingUi visible={loading}/>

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
