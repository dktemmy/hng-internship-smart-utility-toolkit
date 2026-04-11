import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { CurrencyCard } from '../components/CurrencyCard';
import { Header } from '../components/Header';
import { MarketCard } from '../components/MarketCard';
import useTheme from '../context/ThemeContext';
import { CurrencyPickerModal } from '../Modal/CurrencyPickerModal';



export const MarketScreen = () => {
    const { COLORS } = useTheme();
    const [loading, setLoading] = useState(true);
    const [rates, setRates] = useState<any[]>([]);
    const [sendVal, setSendVal] = useState('0')
    const [receiveVal, setReceiveVal] = useState('0')
    const [data, setData] = useState<any>(null)
    const [error, setError] = useState<string | null>(null);

    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const [activeType, setActiveType] = useState<'send' | 'receive'>('send');

    const [sendCurrency, setSendCurrency] = useState('USD');
    const [receiveCurrency, setReceiveCurrency] = useState('NGN');




    const CURRENCIES = [
        { code: 'USD', name: 'US Dollar', icon: 'currency-usd' },
        { code: 'EUR', name: 'Euro', icon: 'currency-eur' },
        { code: 'GBP', name: 'British Pound', icon: 'currency-gbp' },
        { code: 'JPY', name: 'Japanese Yen', icon: 'currency-jpy' },
        { code: 'NGN', name: 'Nigerian Naira', icon: 'currency-ngn' },
    ];


    const handleCurrencySelect = (code: string) => {
        if (activeType === 'send') {
            setSendCurrency(code);
        } else {
            setReceiveCurrency(code);
        }
        setIsPickerOpen(false);
    };


    const swapCurrency = () => {
        const tempCurrency = sendCurrency
        setSendCurrency(receiveCurrency)
        setReceiveCurrency(tempCurrency)

        setSendVal(receiveVal)
    }

    const fetchRates = async () => {
        const API_KEY = process.env.EXPO_PUBLIC_API_KEY
        const BASE_URL = process.env.EXPO_PUBLIC_API
        try {
            setLoading(true);
            setError(null)
            const response = await fetch(`${BASE_URL}${API_KEY}/latest/USD`);
            if (!response.ok) {
                throw new Error('Failed to fetch latest market data');
            }
            const data = await response.json();
            if (data.result === "error") {
                throw new Error(data['error-type'] || 'API Error');
            }
            setData(data)


            const formattedData = [
                {
                    symbol: 'USD',
                    name: 'US Dollar',
                    rate: '1.000',
                    change: '0.00',
                    isPositive: true,
                    icon: 'currency-usd'
                },
                {
                    symbol: 'EUR',
                    name: 'Euro',
                    rate: (data?.conversion_rates?.EUR ?? 0).toFixed(3),
                    change: '0.12',
                    isPositive: false,
                    icon: 'currency-eur'
                },
                {
                    symbol: 'GBP',
                    name: 'British Pound',
                    rate: (data?.conversion_rates?.GBP ?? 0).toFixed(3),
                    change: '0.45',
                    isPositive: true,
                    icon: 'currency-gbp'
                },
                {
                    symbol: 'JPY',
                    name: 'Japanese Yen',
                    rate: (data?.conversion_rates?.JPY ?? 0).toFixed(1),
                    change: '1.20',
                    isPositive: true,
                    icon: 'currency-jpy'
                },
                {
                    symbol: 'NGN',
                    name: 'Nigerian Naira',
                    rate: (data?.conversion_rates?.NGN ?? 0).toFixed(2),
                    change: '2.50',
                    isPositive: false,
                    icon: 'currency-ngn'
                },
            ];

            setRates(formattedData);
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
            console.error("Market Fetch Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (data?.conversion_rates) {
            const sanitizedVal = sendVal.replace(/,/g, '');
            const amount = parseFloat(sanitizedVal);
            console.log(amount)
            if (isNaN(amount)) {
                setReceiveVal("0.00");
                return;
            }

            const fromRate = data.conversion_rates[sendCurrency];
            const toRate = data.conversion_rates[receiveCurrency];

            if (fromRate && toRate) {
                const result = (amount / fromRate) * toRate;

                setReceiveVal(result.toFixed(2));
            }
        }
    }, [sendVal, sendCurrency, receiveCurrency, data]);

    useEffect(() => { fetchRates(); }, []);

    return (
        <ScrollView
            className="flex-1 px-6 pt-4"
            style={{ backgroundColor: COLORS.background }}
            contentContainerStyle={{ paddingBottom: 45 }}
            refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchRates} tintColor={COLORS.blueAccent} />}
        >
            <Header headerText="Market" />

            <CurrencyCard
                sendVal={sendVal}
                receiveVal={receiveVal}
                onSelectSend={() => {
                    setActiveType('send')
                    setIsPickerOpen(true)
                }}
                onSendValueChange={setSendVal}
                sendCurrency={sendCurrency}
                receiveCurrency={receiveCurrency}
                onSelectReceive={() => {
                    setActiveType('receive')
                    setIsPickerOpen(true)
                }}
                onSwap={swapCurrency}
            />

            {isPickerOpen && (<CurrencyPickerModal
                visible={isPickerOpen}
                currencies={CURRENCIES}
                onClose={() => setIsPickerOpen(false)}
                onSelect={handleCurrencySelect}
                selectedCode={activeType === 'send' ? sendCurrency : receiveCurrency}
                COLORS={COLORS}
            />

            )}

            <View className="flex-row justify-between items-end mb-6 mt-6">
                <Text className="text-3xl font-bold" style={{ color: COLORS.textPrimary }}>Live Rates</Text>
                <Text className="text-blueAccent font-black text-[10px] tracking-widest uppercase mb-1">
                    USD Base
                </Text>
            </View>

            {loading && rates.length === 0 ? (
                <ActivityIndicator size="large" color={COLORS.blueAccent} className="mt-20" />
            ) : error ? (
                <View className="items-center mt-20 px-10">
                    <MaterialCommunityIcons name="alert-circle-outline" size={48} color={COLORS.accent || '#EF4444'} />
                    <Text className="text-white text-center mt-4 font-bold opacity-70">{error}</Text>
                    <TouchableOpacity
                        onPress={fetchRates}
                        className="mt-6 px-8 py-3 rounded-full bg-white/10"
                    >
                        <Text style={{ color: COLORS.blueAccent }} className="font-black">RETRY</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View className="pb-20">
                    {rates.map((item) => (
                        <MarketCard key={item.symbol} {...item} />
                    ))}
                </View>
            )}
        </ScrollView>
    );
};