import { useHistory } from "react-router-dom"
import ApplicationPath from "component/global/constant/ApplicationPath"
import { useTranslation } from "lib/hook/useTranslation"

const SystemMenuList = (handleChangeTab) => {
    const history = useHistory()
    const { PATH_TO_SETTING } = ApplicationPath
    const label = {
        labelDocumentNumbering: useTranslation(
            "DocumentNumbering",
            "Document Numbering"
        ),
    }
    const systemMenuKey = [
        {
            key: "document-numbering",
            label: label.labelDocumentNumbering,
        },
    ]
    const systemMenuList = systemMenuKey?.map((item) => {
        return {
            key: item.key,
            title: item.label,
            className: "form-menu-tab-item",
            label: item.label,
            onClick: () => {
                handleChangeTab(item.key)
                history.push(`${PATH_TO_SETTING}/system-setting/${item.key}`)
            },
        }
    })

    return { systemMenuList, systemMenuKey }
}

export default SystemMenuList
