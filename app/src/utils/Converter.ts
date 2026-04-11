type UnitType = 'Length' | 'Weight' | 'Temp';

const RATIOS: any = {
    Length: {
        Meters: 1,
        Kilometers: 0.001,
        Miles: 0.000621371,
        Feet: 3.28084,
    },
    Weight: {
        Kilograms: 1,
        Grams: 1000,
        Pounds: 2.20462,
        Ounces: 35.274,
    }
};

export const performConversion = (value: string, from: string, to: string, type: UnitType): string => {
    if (!value || value.trim() === "") return "0"
    const num = parseFloat(value);
    if (isNaN(num)) return "0";

    if (type === 'Temp') {
        if (from === to) return num.toString();

        let celsius = from === 'Fahrenheit' ? (num - 32) / 1.8 : num;

        let result = to === 'Fahrenheit' ? (celsius * 1.8) + 32 : celsius;
        return result.toFixed(2);
    }

    // Length & Weight Logic (Base conversion)
    const baseValue = num / RATIOS[type][from];
    const finalValue = baseValue * RATIOS[type][to];

    return finalValue % 1 === 0 ? finalValue.toString() : finalValue.toFixed(4);
};