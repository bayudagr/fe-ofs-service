import SettingListingTable from "component/setting/SettingListingTable"

const Index = () => {
    return (
        <SettingListingTable
            tabKey="event-type"
            datasource={{
                COLUMN: ["Code", "Name", "Specimen"],
                DATA: [],
            }}
        />
    )
}

export default Index
