export default [
    {
        "path": "/",
        "component": () => import( "#src/components/private.view" ),
        "meta": {
            "publicRedirect": "/signin",
        },
        "children": [
            {
                "path": "",
                "redirect": "/dashboard",
            },
            {
                "path": "dashboard",
                "name": "dashboard",
                "component": () => import( "#src/components/private/dashboard.view" ),
            },
            {
                "path": "settings",
                "name": "settings",
                "component": () => import( "#src/components/private/settings.view" ),
            },
        ],
    },
    {
        "path": "/signin",
        "component": () => import( "#src/public" ),
        "meta": {
            "privateRedirect": "/",
        },
    },
];
