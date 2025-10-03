import { Table, Pagination } from "antd"
import { useEffect, useState } from "react"

const ListingTable = ({ dataSource = [], columns = [], style = {} }) => {
    const [list, setList] = useState([])
    const [paginationConfig, setPaginationConfig] = useState({
        pageSize: 10,
        page: 1,
    })

    const handleSliceDatasource = (page, pageSize) => {
        const start = pageSize * page - pageSize
        const end = pageSize * page - 1
        const newData = dataSource.slice(start, end)

        setList(newData)
    }

    useEffect(() => {
        const { pageSize, page } = paginationConfig
        handleSliceDatasource(page, pageSize)
    }, [dataSource])

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                rowGap: 16,
                height: "100%",
                boxSizing: "content-box",
            }}
        >
            <div style={{ height: "100%", overflow: "hidden" }}>
                <Table
                    style={{ height: "100%", ...style }}
                    dataSource={list}
                    columns={columns}
                    pagination={false}
                    className="ofs-listing-table"
                    {...(list?.length > 0 && {
                        scroll: { x: "max-content", y: "calc(100% - 72px)" },
                    })}
                />
            </div>
            <Pagination
                total={dataSource?.length || 0}
                showTotal={(total, range) =>
                    `${range[0]}-${range[1]} of ${total} items`
                }
                defaultPageSize={paginationConfig.pageSize}
                defaultCurrent={paginationConfig.page}
                align="end"
                onChange={(page, pageSize) => {
                    handleSliceDatasource(page, pageSize)
                }}
            />
        </div>
    )
}

export default ListingTable
