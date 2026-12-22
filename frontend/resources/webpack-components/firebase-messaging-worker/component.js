import WebpackComponent from "@corejslib/vue-ext/webpack-components/firebase-messaging-worker";

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }
}
