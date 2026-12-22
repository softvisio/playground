import WebpackComponent from "@corejslib/primevue/webpack-components/main";

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }
}
