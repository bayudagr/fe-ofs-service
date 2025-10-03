import { Typography, Form, Switch, Row, Col } from "antd"
import styled from "styled-components"
import { useContext, useEffect, useState } from "react"
import { MySpecimenContext } from "context/main/my-specimen/index"
import ReptilePlaceholder from "assets/images/ReptilePlaceholder.jpg"
import Control from "lib/component/form/control"
import useFetch, { onFetch } from "lib/hook/useFetch"
import { CheckOutlined, CloseOutlined } from "@ant-design/icons"
import onErrorMessage from "lib/helper/onErrorMessage"

const ImageWrapper = styled.div`
    text-align: center;
    margin: 20px;
`

const MySpecimenGeneralInfoForm = ({ type = "edit" }) => {
    const { form_general_info, initialState, listSpecimen } =
        useContext(MySpecimenContext)
    const [deceased, setDeceased] = useState(false)
    const [useSpecies, setUseSpecies] = useState(false)

    const { IS_DECEASED, THUMBNAIL } = initialState

    const speciesList = useFetch(
        `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/setting/species/listoption`
    )

    const handleChangeUseSpecies = (flag) => {
        setUseSpecies(flag)

        const formData = { ...form_general_info.getFieldsValue() }
        if (!flag) {
            const newData = {
                ...formData,
                COMMON_NAME: null,
                SCIENTIFIC_NAME: null,
                SPECIES_CODE: null,
            }

            form_general_info.setFieldsValue(newData)
        }
    }

    const handleChangeSpecies = (val) => {
        const API_GO = `${process.env.REACT_APP_ENDPOINT_GO}v1/ofs/setting/species/list`
        const PAYLOAD_GO = {
            SPECIES_CODE: val,
        }
        onFetch(
            {
                name: "get-species-listoption",
                method: "POST",
                url: API_GO,
                data: PAYLOAD_GO,
            },
            (res) => {
                const list = res.data.DATA.DATA || []
                const column = res.data.DATA.COLUMN || []

                const result = []
                if (list?.length > 0 && column?.length > 0) {
                    list.forEach((val) => {
                        const tmpData = {}
                        column.forEach((col, c) => {
                            tmpData[col.toUpperCase()] = val[c]
                        })
                        result.push(tmpData)
                    })
                }
                if (result?.length > 0) {
                    const formData = { ...form_general_info.getFieldsValue() }
                    const newData = {
                        ...formData,
                        SCIENTIFIC_NAME: result[0]?.SCIENTIFIC_NAME,
                        COMMON_NAME: result[0]?.COMMON_NAME,
                    }
                    form_general_info.setFieldsValue(newData)
                }
            },
            (err) => {
                onErrorMessage(err)
            }
        )
    }

    useEffect(() => {
        const formData = form_general_info.getFieldsValue()
        if (formData?.SPECIES_CODE) {
            setUseSpecies(true)
        } else {
            setUseSpecies(false)
        }
    }, [])

    return (
        <>
            <div style={{ marginBottom: 32 }}>
                <Typography.Text className="text-grey font-weight-600">
                    General Info
                </Typography.Text>
            </div>
            <Form
                form={form_general_info}
                name="frmGeneralInfo"
                labelCol={{ xs: 24, sm: 24, md: 6, lg: 6, xl: 6 }}
                wrapperCol={{ xs: 24, sm: 24, md: 10, lg: 10, xl: 10 }}
            >
                {type == "edit" && (
                    <ImageWrapper>
                        <img
                            alt="test"
                            src={
                                THUMBNAIL !== ""
                                    ? `${process.env.REACT_APP_ENDPOINT_LIB}/${THUMBNAIL}` ||
                                      ReptilePlaceholder
                                    : ReptilePlaceholder
                            }
                            style={{
                                height: 250,
                                backgroundColor: "rgb(225, 235, 253)",
                                padding: 5,
                                objectFit: "cover",
                            }}
                        />
                    </ImageWrapper>
                )}
                <Form.Item type="hidden" name="MYSPEC_CODE" />
                <Control type="text" name="NAME" label="Name" />
                <Control
                    type="select"
                    label="Specimen"
                    name="SPECIMEN"
                    optionList={listSpecimen}
                />
                <Row style={{ marginBottom: 24 }}>
                    <Col xs={24} sm={24} md={6} lg={6} xl={6}></Col>
                    <Col
                        xs={24}
                        sm={24}
                        md={10}
                        lg={10}
                        xl={10}
                        style={{ display: "flex", gap: 12 }}
                    >
                        <Switch
                            checkedChildren={<CheckOutlined />}
                            unCheckedChildren={<CloseOutlined />}
                            onChange={(val) => handleChangeUseSpecies(val)}
                            defaultChecked={useSpecies}
                        />
                        <Typography.Text>Use Species</Typography.Text>
                    </Col>
                </Row>
                {useSpecies ? (
                    <Control
                        type="select"
                        label="Species"
                        name="SPECIES_CODE"
                        optionList={speciesList}
                        onChange={(val) => handleChangeSpecies(val)}
                    />
                ) : (
                    <Control
                        type="text"
                        name="SCIENTIFIC_NAME"
                        label="Scientific Name"
                    />
                )}
                <Control type="text" name="COMMON_NAME" label="Common Name" />
                <Control
                    type="select"
                    name="GENDER"
                    label="Gender"
                    optionList={[
                        { VALUE: 0, LABEL: "Female" },
                        { VALUE: 1, LABEL: "Male" },
                        { VALUE: 2, LABEL: "Unsex" },
                    ]}
                />
                <Control type="date" name="ACQUIRE_DATE" label="Acquire Date" />
                <Control
                    type="checkbox"
                    name="IS_DECEASED"
                    label="Deceased"
                    listOptions={[
                        {
                            LABEL: "Yes",
                            VALUE: "1",
                        },
                    ]}
                    onChange={(e) => setDeceased(e.target.checked)}
                    isSingleCheckbox={true}
                    defaultChecked={IS_DECEASED}
                />
                {deceased && (
                    <Control
                        type="date"
                        name="DECEASED_DATE"
                        label="Date of Deceased"
                    />
                )}
            </Form>
        </>
    )
}

export default MySpecimenGeneralInfoForm
