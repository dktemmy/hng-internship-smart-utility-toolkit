import { useEffect, useRef, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BMIInput } from "../components/BMIInput";
import { BMIRangeBar } from "../components/BMIRangeBar";
import { Header } from "../components/Header";
import { SystemToggle } from "../components/SystemToggle";
import useTheme from "../context/ThemeContext";
import { calculateBMI, getBmiCategory } from "../utils/CalculateBMI";
import { getItem, saveItem, STORAGE_KEYS } from "../utils/Storage";


export const BMIScreen = () => {
    const { COLORS } = useTheme();
    const [system, setSystem] = useState<'metric' | 'imperial'>('metric');
    const [h, setH] = useState('0');
    const [w, setW] = useState('0');
    const [result, setResult] = useState<number | null>(0);
    const isInitialLoad = useRef(true);


    useEffect(() => {
        const BMI = calculateBMI({ height: h, weight: w, unitSystem: system })
        if (BMI !== undefined) {
            setResult(BMI)

        }
    }, [h, w, system])
    useEffect(() => {
        const loadScreen = async () => {
            try {
                const savedSystem = await getItem(STORAGE_KEYS.UNIT_SYSTEM)
                const savedBMI = await getItem(STORAGE_KEYS.BMI_VALUES)
                if (savedSystem !== null) {
                    setSystem(savedSystem)

                }
                if (savedBMI !== null) {
                    setH(savedBMI.height ?? '0')
                    setW(savedBMI.weight ?? '0')
                }
                isInitialLoad.current = false;
            } catch (error) {
                console.error('Failed to load saved BMI data:', error)
            }
        }
        loadScreen()
    }, [])

    useEffect(() => {
        if (isInitialLoad.current) {
            return
        }
        const timer = setTimeout(() => {
            const dataToSave = {
                height: h,
                weight: w
            }
            saveItem(STORAGE_KEYS.BMI_VALUES, dataToSave)
        }, 1000)
        return () => clearTimeout(timer);
    }, [h, w])
    const currentCat = result ? getBmiCategory(result) : null;

    return (
        <ScrollView className="flex-1 px-6 pt-10" style={{ backgroundColor: COLORS.background }}
            contentContainerStyle={{ paddingBottom: 45 }}
        >

            <Header
                headerText="BMI Calc"
            />
            <Text className="text-4xl font-black mb-2" style={{ color: COLORS.textPrimary }}>BMI Calculator</Text>
            <Text className="text-sm opacity-50 mb-8" style={{ color: COLORS.textPrimary }}>Precision body mass index analysis.</Text>

            <SystemToggle active={system} onSelect={(newVal) => {
                setSystem(newVal); saveItem(STORAGE_KEYS.UNIT_SYSTEM, newVal)
            }} />

            <BMIInput label="Height" value={h} unit={system === 'metric' ? 'cm' : 'in'} onChange={setH} />
            <BMIInput label="Weight" value={w} unit={system === 'metric' ? 'kg' : 'lb'} onChange={setW} />

            {/* Result Section */}
            <View className="items-center mt-4">
                <Text className="text-[10px] font-bold opacity-50" style={{ color: COLORS.textPrimary }}>YOUR RESULT</Text>
                <Text className="text-8xl font-black my-2" style={{ color: COLORS.blueAccent }}>{result || '--'}</Text>

                <View className="bg-white/5 px-6 py-2 rounded-full border border-white/10">
                    <Text className="font-bold text-blue-400">{currentCat?.label}</Text>
                </View>

                <BMIRangeBar bmi={result || 0} />
            </View>

            <TouchableOpacity
                className="py-6 rounded-[32px] items-center mt-6"
                style={{ backgroundColor: COLORS.blueAccent }}
            >
                <Text className="text-black font-black text-lg">CALCULATE BMI ⚡</Text>
            </TouchableOpacity>

            <View className="flex-row flex-wrap justify-between mt-10 pb-20">
                {[
                    { label: 'Underweight', range: '< 18.5', color: '#FBBF24' },
                    { label: 'Normal', range: '18.5 – 24.9', color: '#60A5FA' },
                    { label: 'Overweight', range: '25.0 – 29.9', color: '#F87171' },
                    { label: 'Obese', range: '30.0 +', color: '#EF4444' }
                ].map((item) => (
                    <View
                        key={item.label}
                        className="w-[48%] p-6 rounded-[32px] mb-4 border"
                        style={{
                            backgroundColor: '#121212', // Solid dark surface
                            borderColor: 'rgba(255, 255, 255, 0.08)' // Distinct but subtle border
                        }}
                    >
                        <Text
                            className="text-[10px] font-black tracking-widest uppercase mb-2"
                            style={{ color: item.color }} // Uses the specific category color
                        >
                            {item.label}
                        </Text>
                        <Text className="text-xl font-black text-white">
                            {item.range}
                        </Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};