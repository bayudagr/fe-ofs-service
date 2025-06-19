import { lazy } from "react"
import ApplicationPath from "../constant/ApplicationPath"

const {
    PATH_TO_HOME,
    PATH_TO_MYSPECIMEN,
    PATH_TO_MYSPECIMEN_ADD,
    PATH_TO_MYSPECIMEN_EDIT,
    PATH_TO_CARESHEET,
    PATH_TO_SETTING,
} = ApplicationPath

const AppRoutes = [
    {
        exact: true,
        path: "/ofs",
        component: lazy(() => import("pages/main/home")),
        state: PATH_TO_HOME,
    },
    {
        path: PATH_TO_HOME,
        component: lazy(() => import("pages/main/home")),
        state: PATH_TO_HOME,
    },
    {
        path: PATH_TO_MYSPECIMEN,
        component: lazy(() => import("pages/main/my-specimen")),
        context: lazy(() => import("context/main/my-specimen")),
        state: PATH_TO_MYSPECIMEN,
    },
    {
        path: PATH_TO_MYSPECIMEN_ADD,
        component: lazy(() => import("pages/main/my-specimen/MySpecimenAdd")),
        context: lazy(() => import("context/main/my-specimen")),
        state: PATH_TO_MYSPECIMEN_ADD,
    },
    {
        path: `${PATH_TO_MYSPECIMEN_EDIT}/:sp_code`,
        component: lazy(() => import("pages/main/my-specimen/MySpecimenEdit")),
        context: lazy(() => import("context/main/my-specimen")),
        state: PATH_TO_MYSPECIMEN_EDIT,
    },
    {
        path: PATH_TO_CARESHEET,
        component: lazy(() => import("pages/main/caresheet")),
        context: lazy(() => import("context/main/caresheet")),
        state: PATH_TO_CARESHEET,
    },
    {
        path: PATH_TO_SETTING,
        component: lazy(() => import("pages/setting")),
        context: lazy(() => import("context/setting")),
        state: PATH_TO_SETTING,
    },
]

export default AppRoutes
