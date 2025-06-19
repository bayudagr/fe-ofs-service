import React, { useState } from "react"

export const SettingContext = React.createContext({})

export const SettingContextProvider = ({ children }) => {
    const [showActionButton, setShowActionButton] = useState(false)
    const [activeTab, setActiveTab] = useState(["specimen"])

    const handleSubmitForm = (form_instance) => {
        alert("ini submit")
    }

    const provider = {
        showActionButton,
        setShowActionButton,
        activeTab,
        setActiveTab,
        handleSubmitForm,
    }

    return (
        <SettingContext.Provider value={provider}>
            {children}
        </SettingContext.Provider>
    )
}

export default SettingContextProvider
