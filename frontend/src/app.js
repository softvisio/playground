import routes from "#src/routes";
import VueApp from "#vue/app";

export default class App extends VueApp {

    // public
    async init () {
        await super.init();

        this._addRoutes( routes );
    }
}
