import SettingListingTable from "component/setting/SettingListingTable"

const Index = () => {
    return (
        <SettingListingTable
            tabKey="event-type"
            datasource={{
                COLUMN: ["Code", "Name"],
                DATA: [
                    ["FEEDING", "Feeding"],
                    ["MOLTING", "Molting"],
                    ["REHOUSE", "Rehouse"],
                    ["PAIRING", "Pairing"],
                    ["SHEDDING", "Shedding"],
                ],
            }}
        />
    )
}

export default Index
