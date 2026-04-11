export const getTime = (h: number) => {

    if (h < 12) return { label: 'Morning' }
    if (h >= 12 && h < 18) return { label: "Afternoon" }
    return { label: 'Evening' }
}