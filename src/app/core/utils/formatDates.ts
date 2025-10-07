export const formatIsoStringToDate=(date?:Date|string): string=>{
    if(!date) return ""
    return (date as unknown as string).split('T')[0]
}