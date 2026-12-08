import stream from "#core/stream";

export default class Playground {
    #app;
    #config;

    constructor ( app, config ) {
        this.#app = app;
        this.#config = config;
    }

    // properties
    get app () {
        return this.#app;
    }

    get config () {
        return this.#config;
    }

    // public
    async init () {

        // init db
        const res = await this.app.dbh.schema.migrate( new URL( "db", import.meta.url ) );
        if ( !res.ok ) return res;

        return result( 200 );
    }

    async start () {

        // start threads
        const res = await this.app.threads.startThread( {
            "name": "playground",
            "numberOfThreads": 1,
            "module": new URL( "threads/worker.js", import.meta.url ),
            "args": null,
        } );
        if ( !res.ok ) return res;

        this.app.publicHttpServer.get( "/slice", async req => {
            console.log( "---", req.headers );

            const body = stream.Readable.from( "a".repeat( 1024 * 2 ), { "objectMode": false } );

            req.end( {
                "status": 200,
                "headers": {
                    "accept-ranges": "bytes",
                    "content-type": "text/html",

                    "cache-control": "public, max-age=300",

                    "etag": { "etag": "a" },
                    "last-modified": Temporal.Now.instant(),
                },
                body,
                "options": {
                    "compress": null,
                },
            } );
        } );

        // setInterval( () => {
        //     this.app.publishToRpc( "test", "rpc", 1, 2, 3 );

        //     this.app.publishToApi( {
        //         "name": "test",
        //         "users": [ "root" ],
        //         "data": [ "api", 4, 5, 6 ],
        //     } );
        // }, 2000 );

        // this.app.on( "api/test1", ( ctx, ...args ) => console.log( "--- incoming", "test", ctx.user.id, ...args ) );

        // test cluster events
        // const id = Math.floor( Math.random() * 1000 );
        // this.on( "/test", data => ( data.id === id ? "" : console.log( "--- test", data ) ) );
        // setInterval( () => this.app.publish( "/test", { id, "timestamp": Date.now() } ), 1000 );

        // setInterval( () => {
        //     this.app.publishToApi( {
        //         "name": "/test",
        //         "users": [ "guests" ],
        //     } );

        //     this.app.notifications.sendNotification( "other", -1, "test", "test" );
        // }, 3000 );

        // XXX
        await this._testStorage();

        // var res;

        // res = await this.telegram.bots.getBotById( 1 ).files.createFile( {
        //     "fileId": "BQACAgIAAxkBAAIFp2UdnrxoXd_Z6u8NcO6gcB_8Nq1jAAKdOwACn-TxSLBmHg8FX1lKMAQ",
        //     "fileUniqueId": "AgADnTsAAp_k8Ug",
        //     "filename": "image.jpg",
        //     "contentType": "image/jpeg",
        // } );
        // console.log( res );

        // res = await this.telegram.bots.getBotById( 1 ).files.getFile( "BQACAgIAAxkBAAIFp2UdnrxoXd_Z6u8NcO6gcB_8Nq1jAAKdOwACn-TxSLBmHg8FX1lKMAQ" );

        // // res = await this.telegram.bots.getBotById( 1 ).files.getFile( 1 );
        // console.log( res );

        return result( 200 );
    }

    // protected
    // curl -v "http://devel/storage/encrypted/test.txt" -H "Cache-Control: no-cache" -r2-4
    async _testStorage () {
        var res;

        const path = "/encrypted/test.txt";

        res = await this.app.storage.upload( path, new Blob( [ "1234567890" ] ) );
        console.log( "--- UPLOAD:", res + "" );
        if ( !res.ok ) process.exit();

        console.log( "--- GLOB:", await this.app.storage.glob( "**", { "cwd": "/1" } ) );

        // res = await this.app.storage.deleteFiles( path );
        // console.log( "--- DELETE:", res + "" );
        // if ( !res.ok ) process.exit();

        // await this.app.storage.clear();

        // res = await this.app.storage.copyFile( path, path + ".COPY" );
        // console.log( res );
    }
}
