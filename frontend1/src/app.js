import routes from "#src/routes";
import VueApp from "#vue/app";

export default class App extends VueApp {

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
