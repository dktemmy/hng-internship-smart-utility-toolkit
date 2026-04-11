
type CalculateBMIProps = {
    height: string,
    weight: string,
    unitSystem: string
}
export const calculateBMI = ({ height, weight, unitSystem }: CalculateBMIProps) => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w) return;

    let result = 0;
    if (unitSystem === 'metric') {
        // height is in cm, need meters
        const heightInMeters = h / 100;
        result = w / (heightInMeters * heightInMeters);
    } else {
        // Imperial formula
        result = 703 * (w / (h * h));
    }
    const BMI = (parseFloat(result.toFixed(1)));

    return BMI
};

export const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'UNDERWEIGHT', color: '#FBBF24' };
    if (val < 25) return { label: 'HEALTHY WEIGHT', color: '#60A5FA' };
    if (val < 30) return { label: 'OVERWEIGHT', color: '#F87171' };
    return { label: 'OBESE', color: '#EF4444' };
};