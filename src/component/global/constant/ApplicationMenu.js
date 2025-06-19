import { BugOutlined, FileOutlined } from "@ant-design/icons"
import { useTranslation } from "../../../lib/hook/useTranslation"
import ApplicationPath from "./ApplicationPath"

const ApplicationMenu = () => {
    const { PATH_TO_MYSPECIMEN, PATH_TO_CARESHEET } = ApplicationPath
    const applicationMenu = [
        {
            key: "my-specimen",
            path: PATH_TO_MYSPECIMEN,
            icon: <BugOutlined />,
            title: useTranslation("MySpecimen", "My Specimen"),
        },
        {
            key: "caresheet",
            path: PATH_TO_CARESHEET,
            icon: <FileOutlined />,
            title: useTranslation("Caresheet", "Caresheet"),
        },
    ]
    return applicationMenu
}

export default ApplicationMenu
