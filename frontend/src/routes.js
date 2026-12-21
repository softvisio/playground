export default [
    {
        "path": "/",
        "component": () => import( "./private" ),
    },
    {
        "path": "/signin",
        "meta": {
            "public": true,
        },
        "component": () => import( "#src/public" ),
    },
];
