<script>
import PrimeVueViewport from "#vue/viewport";

export default {
    "extends": PrimeVueViewport,

    created () {
        this.publicView = () => import( /* webpackChunkName: "public" */ "@/public.vue" );
        this.privateView = () => import( /* webpackChunkName: "private" */ "@/private.vue" );
    },

    "methods": {
        async _route () {
            return PrimeVueViewport.methods._route.call( this );
        },
    },
};
</script>
