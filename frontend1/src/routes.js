export default {
    "private": [
        {
            "path": "/",
            "component": () => import( "#src/components/private.view" ),
            "children": [
                {
                    "path": "",
                    "redirect": "/dashboard",
                },
                {
                    "path": "dashboard",
                    "component": () => import( "#src/components/private/dashboard.view" ),
                },
                {
                    "path": "settings",
                    "component": () => import( "#src/components/private/settings.view" ),
                },
            ],
        },
    ],
    "public": [
        {
            "path": "/signin",
            "component": () => import( "#src/components/public.view" ),
            "meta": {
                "redirectIfAuthenticated": "/",
            },
        },
    ],
};
