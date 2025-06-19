import { Breadcrumb, Typography } from "antd"
import { useLocation } from "react-router-dom"

const AppBreadcrumb = () => {
    const { pathname } = useLocation()
    const pathList = pathname.split(/[/,.]/).filter((el) => el !== "")
    const breadcrumbPath = pathList.length
        ? pathList.map((idx) => {
              return {
                  title: (
                      <Typography.Text className="text-grey">
                          {idx}
                      </Typography.Text>
                  ),
              }
          })
        : []

    return <Breadcrumb items={breadcrumbPath} />
}

export default AppBreadcrumb
