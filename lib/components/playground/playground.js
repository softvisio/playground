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

        // await this._testStorage();

        // this._testEvents();

        // this._testTelegram();

        return result( 200 );
    }

    // protected
    // curl -v "http://devel/storage/encrypted/test.txt" -H "Cache-Control: no-cache" -r2-4
    async _testStorage () {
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

        const path = "/encrypted/test.txt";

        const res = await this.app.storage.upload( path, new Blob( [ "1234567890" ] ) );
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

    async _testEvents () {
        this.app.on( "/test", ( ...args ) => console.log( "--- event: test", args ) );

        setInterval(
            () =>
                this.app.publishToApi( {
                    "name": "/test",
                    "data": [
                        Math.floor( Math.random() * 100 ),
                        {
                            "a": Date.now(),
                        },
                    ],
                    "users": [ "guests", "root" ],
                } ),
            10_000
        );
    }

    async _testTelegram () {
        let res;

        res = await this.telegram.bots.getBotById( 1 ).files.createFile( {
            "fileId": "BQACAgIAAxkBAAIFp2UdnrxoXd_Z6u8NcO6gcB_8Nq1jAAKdOwACn-TxSLBmHg8FX1lKMAQ",
            "fileUniqueId": "AgADnTsAAp_k8Ug",
            "filename": "image.jpg",
            "contentType": "image/jpeg",
        } );
        console.log( res );

        res = await this.telegram.bots.getBotById( 1 ).files.getFile( "BQACAgIAAxkBAAIFp2UdnrxoXd_Z6u8NcO6gcB_8Nq1jAAKdOwACn-TxSLBmHg8FX1lKMAQ" );

        // res = await this.telegram.bots.getBotById( 1 ).files.getFile( 1 );
        console.log( res );
    }
}
