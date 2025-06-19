import { Layout } from "antd"
import HeaderFilter from "component/global/layout/HeaderFilter"
import CaresheetFormFilter from "component/main/caresheet/CaresheetFormFilter"
import { useContext } from "react"
import { CaresheetContext } from "context/main/caresheet"
import ListingTable from "component/global/layout/ListingTable"
import { Link } from "react-router-dom"
import { DownloadLink } from "component/global/helper/DownloadLink"

const CaresheetList = () => {
    const { caresheetList } = useContext(CaresheetContext)
    return (
        <Layout style={{ height: "100%" }}>
            <HeaderFilter backUrl="/ofs/home">
                <CaresheetFormFilter />
            </HeaderFilter>
            <Layout.Content className="App-ContentWrapper">
                <ListingTable
                    style={{ height: "100%" }}
                    dataSource={caresheetList}
                    columns={[
                        {
                            title: "Specimen",
                            dataIndex: "SPECIMEN",
                            key: "specimen",
                            width: "20%",
                        },
                        {
                            title: "Species",
                            dataIndex: "SP_NAME",
                            key: "species",
                            width: "30%",
                        },
                        {
                            title: "Common Name",
                            dataIndex: "COMMON_NAME",
                            key: "common_name",
                            width: "30%",
                        },
                        {
                            title: "Attachment",
                            key: "attachment",
                            render: (_, r) => {
                                return (
                                    <>
                                        {r?.ATTACHMENT !== "" ? (
                                            <DownloadLink
                                                url={r?.ATTACHMENT}
                                                fileName={r?.SP_NAME}
                                                buttonProps={{
                                                    variant: "link",
                                                    color: "primary",
                                                }}
                                            >
                                                Download
                                            </DownloadLink>
                                        ) : (
                                            <div align="center">-</div>
                                        )}
                                    </>
                                )
                            },
                            width: "20%",
                        },
                    ]}
                />
            </Layout.Content>
        </Layout>
    )
}

export default CaresheetList
