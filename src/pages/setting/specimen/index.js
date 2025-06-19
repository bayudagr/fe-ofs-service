import SettingListingTable from "component/setting/SettingListingTable"

const Index = () => {
    return (
        <SettingListingTable
            tabKey="specimen"
            datasource={{
                COLUMN: ["Code", "Name"],
                DATA: [
                    ["Arachnid", "Arachnid"],
                    ["Serpentes", "Serpentes"],
                ],
            }}
        />
    )
}

export default Index
