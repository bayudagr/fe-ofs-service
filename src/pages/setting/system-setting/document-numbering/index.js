import SettingListingTable from "component/setting/SettingListingTable"
import { useEffect, useState } from "react"
import axios from "axios"

const Index = () => {
    const [listing, setListing] = useState({ DATA: [], COLUMN: [] })

    const fetchListing = async () => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/setting/sys/docnumber/list`,
                { test: "test" }
            )
            console.log(response)
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const data = response.data.DATA || { DATA: [], COLUMN: [] }
            console.log(data)
            setListing(data)
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchListing()
    }, [])

    return (
        <SettingListingTable tabKey="document-numbering" datasource={listing} />
    )
}

export default Index
