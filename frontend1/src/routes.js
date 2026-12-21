export default [

    // private section: layout with the menu and nested pages
    {
        "path": "/",
        "component": () => import( "./private.vue" ),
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
];
