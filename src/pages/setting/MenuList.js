import { useTranslation } from "lib/hook/useTranslation"

const MenuList = () => {
    const label = {
        labelSpecimen: useTranslation("Specimen", "Specimen"),
        labelSpecies: useTranslation("Species", "Species"),
        labelEventType: useTranslation("EventType", "Event Type"),
    }

    const menuKeys = [
        {
            label: label.labelSpecimen,
            key: "specimen",
        },
        {
            label: label.labelSpecies,
            key: "species",
        },
        {
            label: label.labelEventType,
            key: "event-type",
        },
    ]

    return { menuKeys }
}

export default MenuList
