import React, { useEffect, useState } from "react"
import { Form } from "antd"

export const CaresheetContext = React.createContext({})

export const CaresheetContextProvider = ({ children }) => {
    const [form_caresheet_filter] = Form.useForm()
    const [form_caresheet] = Form.useForm()

    const [caresheetList, setCaresheetList] = useState([])

    const handleMappingListing = () => {
        const data = [
            {
                SPECIMEN: "Arachnid",
                SP_CODE: 1,
                SP_NAME: "Chromatopelma Cyaneopubescens",
                COMMON_NAME: "Green Bottle Blue Tarantula",
                ATTACHMENT: "",
            },
            {
                SPECIMEN: "Arachnid",
                SP_CODE: 2,
                SP_NAME: "Caribena Versicolor",
                COMMON_NAME: "Antiles Pinktoe Tarantula",
                ATTACHMENT: `${process.env.REACT_APP_ENDPOINT_LIB}caresheet/arboreal_import.pdf`,
            },
        ]

        setCaresheetList(data)
    }

    useEffect(() => {
        let ignore = false

        if (!ignore) {
            handleMappingListing()
        }

        return () => {
            ignore = true
        }
    }, [])

    const provider = {
        form_caresheet_filter,
        form_caresheet,
        caresheetList,
    }

    return (
        <CaresheetContext.Provider value={provider}>
            {children}
        </CaresheetContext.Provider>
    )
}

export default CaresheetContextProvider
