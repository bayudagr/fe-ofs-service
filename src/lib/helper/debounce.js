/**
 * @param {Function} func
 * @param {number} timeout
 * @returns {(...args) => void}
 */
export function debounce(func, timeout = 300) {
    let timer
    return (...args) => {
        clearTimeout(timer)
        timer = setTimeout(() => {
            func.apply(this, args)
        }, timeout)
    }
}
