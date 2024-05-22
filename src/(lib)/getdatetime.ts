const getDateTime = () => {
    const date = new Date()
    return `${ date.getFullYear() }_${ date.getMonth() }_${ date.getDate() }-${ date.getHours() }_${ date.getMinutes() }_${ date.getSeconds() }${ date.getMilliseconds() }`
}
export default getDateTime
