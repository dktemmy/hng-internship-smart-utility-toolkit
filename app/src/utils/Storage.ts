import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
    THEME: 'user_theme',
    UNIT_SYSTEM: 'unit_system',
    USER_PROFILE: 'user_profile',
    METRIC_CATEGORY: 'metric_cat',
    METRIC_VAL: 'metric_val',
    SEND_CURRENCY_CODE: 'send_currency_code',
    RECEIVE_CURRENCY_CODE: 'receive_currency_code',
    BMI_VALUES: 'BMI_values',
    SEND_VAL: 'send_val'

};

export const saveItem = async (key: string, value: any) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    } catch (err) {
        console.error("Error saving to storage", err);
    }
};

export const getItem = async (key: string) => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (err) {
        console.error("Error reading from storage", err);
        return null;
    }
};