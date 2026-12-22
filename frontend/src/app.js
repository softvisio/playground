import routes from "#src/routes";
import VueExtApp from "#vue/app";

export default class App extends VueExtApp {

    // protected
    _createRouter () {
        const router = super._createRouter();

        for ( const route of routes ) router.addRoute( route );

        router.beforeEach( async to => {
            if ( this.user ) {
                if ( to.meta.privateRedirect ) {
                    return to.meta.privateRedirect;
                }
                else {
                    return true;
                }
            }
            else {
                if ( to.meta.publicRedirect ) {
                    return to.meta.publicRedirect;
                }
                else {
                    return true;
                }
            }
        } );

        return router;
    }
}
