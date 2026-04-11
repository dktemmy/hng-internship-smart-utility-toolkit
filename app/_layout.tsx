import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import '../global.css';
import SafeScreen from "./src/components/SafeScreen";
import { ThemeProvider } from "./src/context/ThemeContext";




export default function RootLayout() {
  return (

    <SafeAreaProvider>
      <SafeScreen>
        <ThemeProvider>
          <Stack screenOptions={{ headerShown: false }} >
            <Stack.Screen name="(tabs)" />
          </Stack>
        </ThemeProvider>

      </SafeScreen>

    </SafeAreaProvider>



  )

}
