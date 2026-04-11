export const FormatWithCommas = (value: string) => {
    if (!value) return "";


    const [integerPart, decimalPart] = value.split(".");

    const formattedInteger = integerPart
        .replace(/,/g, '')
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',');


    return decimalPart !== undefined ? `${formattedInteger}.${decimalPart}` : formattedInteger;
};