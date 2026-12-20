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
                "component": () => import( "./private/dashboard.vue" ),
            },
            {
                "path": "settings",
                "name": "settings",
                "component": () => import( "./private/settings.vue" ),
            },
        ],
    },

    // public routes with special handlers, see viewport.vue
    {
        "path": "/telegram-webapp",
        "name": "telegram-webapp",
        "meta": {
            "public": true,
            "action": "telegramWebApp",
        },
        "component": () => import( "./empty.vue" ),
    },
    {
        "path": "/reset-password",
        "name": "reset-password",
        "meta": {
            "public": true,
            "action": "resetPassword",
        },
        "component": () => import( "./empty.vue" ),
    },
    {
        "path": "/confirm-email",
        "name": "confirm-email",
        "meta": {
            "public": true,
            "action": "confirmEmail",
        },
        "component": () => import( "./empty.vue" ),
    },
    {
        "path": "/change-email",
        "name": "change-email",
        "meta": {
            "public": true,
            "action": "changeEmail",
        },
        "component": () => import( "./empty.vue" ),
    },
];
