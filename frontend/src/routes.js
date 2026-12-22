export default [
    {
        "path": "/",
        "component": () => import( "./private" ),
        "meta": {
            "publicRedirect": "/signin",
        },
    },
    {
        "path": "/signin",
        "component": () => import( "#src/public" ),
        "meta": {
            "privateRedirect": "/",
        },
    },
];
