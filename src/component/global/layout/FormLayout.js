import { Layout, Space, Button } from "antd"

const FormLayout = ({
    children,
    classElement,
    styleElement,
    hideButton = false,
    formType = "add",
    onClickSubmit,
    onClickDelete,
    onClickCancel,
}) => {
    return (
        <Layout
            className={classElement}
            style={{ height: "100%", ...styleElement }}
        >
            {children}
            {!hideButton && (
                <Layout.Footer className="form-layout-footer">
                    <Space size="middle">
                        <Button>Cancel</Button>
                        <Button
                            className="ofs-btn-primary"
                            {...(onClickSubmit && {
                                onClick: () => onClickSubmit(),
                            })}
                        >
                            Submit
                        </Button>
                        {formType === "edit" && (
                            <Button className="ofs-btn-danger">Delete</Button>
                        )}
                    </Space>
                </Layout.Footer>
            )}
        </Layout>
    )
}

export default FormLayout
