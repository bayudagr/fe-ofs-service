import { Typography, Form } from "antd"
import styled from "styled-components"
import { useContext, useState } from "react"
import { MySpecimenContext } from "context/main/my-specimen/index"
import ReptilePlaceholder from "assets/images/ReptilePlaceholder.jpg"
import Control from "lib/component/form/control"

const ImageWrapper = styled.div`
    text-align: center;
    margin: 20px;
`

const MySpecimenGeneralInfoForm = ({ type = "edit" }) => {
    const { form_general_info, initialState, listSpecimen } =
        useContext(MySpecimenContext)
    const [deceased, setDeceased] = useState(false)

    const { IS_DECEASED, THUMBNAIL } = initialState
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
                <Control
                    type="text"
                    name="SCIENTIFIC_NAME"
                    label="Scientific Name"
                />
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
