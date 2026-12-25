export default [
    {
        "path": "/",
        "component": () => import( "./private" ),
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
                "component": () => import( "./private/dashboard" ),
            },
            {
                "path": "settings",
                "name": "settings",
                "component": () => import( "./private/settings" ),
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
