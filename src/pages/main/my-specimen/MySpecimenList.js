import ApplicationPath from "component/global/constant/ApplicationPath"
import { useHistory } from "react-router-dom"
import { Row, Col, Layout, Skeleton } from "antd"
import HeaderFilter from "component/global/layout/HeaderFilter"
import MySpecimenCard from "./MySpecimenCard"
import MySpecimenFormFilter from "component/main/my-specimen/MySpecimenFormFilter"
import { useEffect, useState } from "react"
import axios from "axios"

const MySpecimenList = () => {
    const { PATH_TO_MYSPECIMEN_ADD } = ApplicationPath
    const history = useHistory()
    const [listSpecimen, setListSpecimen] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchListMySpecimen = async () => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/myspecimen/list`,
                { test: "test" }
            )
            console.log(response)
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const data = response.data.DATA.LIST || []
            setListSpecimen(data)
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchListMySpecimen()
        setIsLoading(false)
    }, [])
    return (
        <>
            {isLoading ? (
                <Skeleton active />
            ) : (
                <Layout>
                    <HeaderFilter
                        backUrl="/ofs/home"
                        addButton={true}
                        onClickAdd={() => history.push(PATH_TO_MYSPECIMEN_ADD)}
                    >
                        <MySpecimenFormFilter />
                    </HeaderFilter>
                    <Layout.Content className="App-ContentWrapper">
                        <div className="container-manage-training-course-list site-layout-background">
                            <div className="card-list" id="scrollableDiv">
                                <Row gutter={[8, 8]}>
                                    {listSpecimen?.map((value, i) => (
                                        <Col
                                            key={i}
                                            xs={24}
                                            sm={24}
                                            md={8}
                                            lg={8}
                                            xl={6}
                                        >
                                            <MySpecimenCard
                                                valueProps={value}
                                            />
                                        </Col>
                                    ))}
                                </Row>
                            </div>
                        </div>
                    </Layout.Content>
                </Layout>
            )}
        </>
    )
}

export default MySpecimenList
