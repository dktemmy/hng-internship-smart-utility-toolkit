import { MaterialCommunityIcons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { CategorySelector } from "../components/CategorySelector"
import { ConversionCard } from "../components/ConversionCard"
import { Header } from "../components/Header"
import useTheme from "../context/ThemeContext"
import { performConversion } from "../utils/Converter"
import { getItem, saveItem, STORAGE_KEYS } from "../utils/Storage"

export const ConvertScreen = () => {
    const [cat, setCat] = useState<'Length' | 'Weight' | 'Temp'>('Length');
    const [val, setVal] = useState("0");
    const [fromUnit, setFromUnit] = useState("Meters");
    const [toUnit, setToUnit] = useState('Kilometers')
    const [result, setResult] = useState("0.00");
    const { COLORS } = useTheme()

    const handleCategoryChange = async (newCat: 'Length' | 'Weight' | 'Temp') => {
        setCat(newCat);
        await saveItem(STORAGE_KEYS.METRIC_CATEGORY, newCat)
        if (newCat === 'Length') {
            setFromUnit("Meters");
            setToUnit("Kilometers");
        } else if (newCat === 'Weight') {
            setFromUnit("Kilograms");
            setToUnit("Pounds");
        } else {
            setFromUnit("Celsius");
            setToUnit("Fahrenheit");
        }
    };

    const handleConvert = () => {
        const res = performConversion(val, fromUnit, toUnit, cat);
        setResult(res);
    };

    const handleChangeUnit = () => {
        Alert.alert('Update', 'This feature will be added in the next update.')
    }

    useEffect(() => {
        if (!val || val === "." || val === "-") {
            setResult("0");
            return;
        }

        // 2. Prevent NaN: Ensure the input is actually a valid number
        const numericCheck = parseFloat(val);
        if (isNaN(numericCheck)) {
            setResult("0");
            return;
        }


        try {
            const res = performConversion(val, fromUnit, toUnit, cat);
            setResult(res);
        } catch (error) {
            console.error("Conversion Error:", error);
            setResult("0");
        }
    }, [val, fromUnit, toUnit, cat]);

    useEffect(() => {
        const loadScreen = async () => {
            const savedItems = await getItem(STORAGE_KEYS.METRIC_CATEGORY)
            const savedVal = await getItem(STORAGE_KEYS.METRIC_VAL)
            if (savedItems !== null && ['Length', 'Weight', 'Temp'].includes(savedItems)) {
                setCat(savedItems as 'Length' | 'Weight' | 'Temp')
                if (savedItems === 'Length') {
                    setFromUnit('Meters')
                    setToUnit('Kilometers')
                } else if (savedItems === 'Weight') {
                    setFromUnit('Kilograms')
                    setToUnit('Pounds')
                } else {
                    setFromUnit('Celsius')
                    setToUnit("Fahrenheit")
                }



            }
            if (savedVal !== null) {
                setVal(savedVal)
            }
        }

        loadScreen()

    }, [])

    useEffect(() => {
        const timer = setTimeout(() => {
            saveItem(STORAGE_KEYS.METRIC_VAL, val)
        }, 1000)
        return () => clearTimeout(timer)
    }, [val])
    return (
        <ScrollView className="flex-1 px-6 pt-4"
            style={{ backgroundColor: COLORS.background }}
            contentContainerStyle={{ paddingBottom: 120 }}>
            <Header
                headerText="Convert"
            />
            <View className="mb-8">
                <Text className="text-[10px] font-black tracking-[2px] mb-1 opacity-60 uppercase" style={{ color: COLORS.textPrimary }}>
                    Select Mode
                </Text>

                {/* Horizontal Category List */}
                <View className="flex-row justify-between items-center mt-4">
                    <CategorySelector
                        title="Length"
                        icon="ruler"
                        isActive={cat === 'Length'}
                        onPress={() => handleCategoryChange('Length')}
                    />
                    <CategorySelector
                        title="Weight"
                        icon="weight"
                        isActive={cat === 'Weight'}
                        onPress={() => handleCategoryChange('Weight')}
                    />
                    <CategorySelector
                        title="Temp"
                        icon='thermometer'
                        isActive={cat === 'Temp'}
                        onPress={() => handleCategoryChange('Temp')}
                    />
                </View>
            </View>

            {/* Input Card */}
            <ConversionCard
                label="From"
                value={val}
                onChangeText={setVal}
                unit={fromUnit}
                icon={cat === 'Length' ? 'ruler' : cat === 'Weight' ? 'weight' : 'thermometer'}
                onUnitPress={handleChangeUnit}
            />

            {/* Floating Swap Button */}
            <TouchableOpacity
                className="w-16 h-16 rounded-full self-center justify-center items-center z-10 -my-8 shadow-xl"
                style={{ backgroundColor: COLORS.blueAccent, shadowColor: COLORS.blueAccent, shadowOpacity: 0.5, shadowRadius: 15 }}
            >
                <MaterialCommunityIcons name="swap-vertical" size={28} color="#000" />
            </TouchableOpacity>

            {/* Output Card */}
            <ConversionCard
                label="To"
                value={result}
                unit={toUnit}
                onChangeText={setResult}
                icon="calculator"
                editable={false}
                onUnitPress={handleChangeUnit}
            />

            {/* Main Action Button */}
            <TouchableOpacity
                onPress={handleConvert}
                className="mt-10 p-6 rounded-[32px] items-center shadow-lg"
                style={{ backgroundColor: COLORS.blueAccent, shadowColor: COLORS.blueAccent, shadowOpacity: 0.3 }}
            >
                <Text className="text-white font-black tracking-[2px] text-lg">CONVERT</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}

