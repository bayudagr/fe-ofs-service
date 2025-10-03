import { Typography, Form } from "antd"
import { useContext } from "react"
import { MySpecimenContext } from "context/main/my-specimen/index"
import Control from "lib/component/form/control/index"

const MySpecimenDataForm = () => {
    const { form_data } = useContext(MySpecimenContext)

    return (
        <>
            <div style={{ marginBottom: 32 }}>
                <Typography.Text className="text-grey font-weight-600">
                    Data
                </Typography.Text>
            </div>
            <Form
                form={form_data}
                name="frmData"
                labelCol={{ xs: 24, sm: 24, md: 6, lg: 6, xl: 6 }}
                wrapperCol={{ xs: 24, sm: 24, md: 10, lg: 10, xl: 10 }}
            >
                <Control type="text" name="MORPH" label="Morph" />
                <Control type="text" name="DAM" label="Dam" />
                <Control type="text" name="SIRE" label="Sire" />
                <Control
                    type="select"
                    name="ORIGIN_TYPE"
                    label="Origin Type"
                    optionList={[
                        { VALUE: "CB", LABEL: "Captive Bred" },
                        { VALUE: "CH", LABEL: "Captive Hatch/Born" },
                        { VALUE: "WC", LABEL: "Wild Caught" },
                    ]}
                />
                <Control
                    type="date"
                    name="DATE_OF_BIRTH"
                    label="Date of Birth"
                />
            </Form>
        </>
    )
}

export default MySpecimenDataForm
