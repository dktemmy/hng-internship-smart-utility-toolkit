import { router } from "expo-router"
import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import { Header } from "../components/Header"

import { useEffect, useState } from "react"
import { Cards } from "../components/Cards"
import useTheme from "../context/ThemeContext"
import { getTime } from "../utils/getTime"

export const Home = () => {
    const { COLORS, toggleDarkMode } = useTheme()
    const [greeting, setGreeting] = useState(getTime(new Date().getHours()).label);
    useEffect(() => {

        const interval = setInterval(() => {
            const currentHour = new Date().getHours();
            setGreeting(getTime(currentHour).label);
        }, 60000);

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);
    return (
        <View className="flex-1"
            style={{ backgroundColor: COLORS.background }}
        >

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
                className="px-6 pt-4"
            >

                <Header />
                {/* Greeting Section */}
                <View className="mb-8">
                    <View className="flex-row items-center gap-1">
                        <Text className="text-2xl font-extrabold tracking-tight"
                            style={{ color: COLORS.textPrimary }}
                        >
                            {greeting},
                        </Text>
                        <Text className="text-4xl font-extrabold tracking-tight"
                            style={{ color: COLORS.textPrimary }}
                        >
                            Olanrewaju.
                        </Text>
                    </View>

                    <Text className="text-lg font-medium mt-1"
                        style={{ color: COLORS.textSecondary }}
                    >

                        Ready to optimize your workflow?
                    </Text>
                </View>

                {/* Tool Cards Container */}

                <View className="gap-5">
                    <Cards
                        title="Unit Converter"
                        subTitle="32 categories available"
                        icon="swap-horizontal"
                        onPress={() => router.push('/(tabs)/Convert')}
                    />

                    <Cards
                        title="Currency"
                        subTitle="Real-time market rates"
                        icon='currency-btc'
                        onPress={() => router.push('/(tabs)/Markert')}
                    />

                    <Cards
                        title="BMI Calc"
                        subTitle="Health metric tracking"
                        icon='heart-pulse'
                        onPress={() => router.push('/(tabs)/BMICalc')}
                    />
                </View>
                <TouchableOpacity onPress={toggleDarkMode}>
                    <Text> Dark mode</Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    )
}

