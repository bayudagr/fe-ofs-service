import { useContext } from "react"
import { useParamsDecrypt } from "lib/helper/paramCrypto"
import { SettingContext } from "context/setting"
import FormLayout from "component/global/layout/FormLayout"
import { Layout, Form } from "antd"
import Control from "lib/component/form/control"
import { useTranslation } from "lib/hook/useTranslation"

const Edit = () => {
    const { code } = useParamsDecrypt()
    const [form_instance] = Form.useForm()
    const { handleSubmitForm } = useContext(SettingContext)
    return (
        <FormLayout
            styleElement={{ marginTop: 16 }}
            onClickSubmit={() => handleSubmitForm(form_instance)}
        >
            <Layout.Content>
                <Form
                    form={form_instance}
                    labelCol={{ xl: 6, lg: 6, md: 6, sm: 24, xs: 24 }}
                    wrapperCol={{ xl: 10, lg: 10, md: 14, sm: 24, xs: 24 }}
                >
                    <Control
                        type="text"
                        name="CODE"
                        label={useTranslation("Code", "Code")}
                        defaultValue={code}
                    />
                    <Control
                        type="text"
                        name="NAME"
                        label={useTranslation("Name", "Name")}
                    />
                </Form>
            </Layout.Content>
        </FormLayout>
    )
}

export default Edit
