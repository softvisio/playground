import routes from "#src/routes";
import VueExtApp from "#vue/app";

export default class App extends VueExtApp {

    // protected
    _createRouter () {
        const router = super._createRouter();

        for ( const route of routes ) router.addRoute( route );

        router.beforeEach( async to => {
            if ( this.user ) {
                if ( to.meta.public ) {
                    return "/";
                }
                else {
                    return true;
                }
            }
            else {
                if ( to.meta.public ) {
                    return true;
                }
                else {
                    return "/signin";
                }
            }
        } );

        return router;
    }
}
