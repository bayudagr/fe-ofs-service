import { useEffect, useState } from "react"
import axios from "axios"

const useFetch = (url = "", payload = {}, method = "post") => {
    const [data, setData] = useState(null)

    const fetchData = async () => {
        try {
            var response = undefined
            if (method === "get") {
                response = await axios.get(url)
            } else {
                response = await axios.post(url, payload)
            }
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const list = response.data.DATA.DATA || []
            const column = response.data.DATA.COLUMN || []

            const result = []
            if (list?.length > 0 && column?.length > 0) {
                list.forEach((val) => {
                    const tmpData = {}
                    column.forEach((col, c) => {
                        tmpData[col] = val[c]
                    })
                    result.push(tmpData)
                })
            } else if (column?.length > 0) {
                const tmpData = {}
                column.forEach((col, c) => {
                    tmpData[col] = ""
                })
                result.push(tmpData)
            }
            setData(result)
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchData()
    }, [url])

    return data
}

export const onFetch = async (config, successCallback, errorCallback) => {
    if (config.method) {
        try {
            const res = await axios({
                method: config.method,
                params: config.params && { ...config.params },
                data: config.data && { ...config.data },
                headers: config.headers && { ...config.headers },
                ...config,
                url: config.url,
            })
            if (successCallback) {
                successCallback(res)
            }
        } catch (e) {
            console.log(e)
            if (errorCallback) {
                errorCallback(e)
            }
        }
    } else {
        console.error("Method is undefined")
    }
}

export default useFetch
