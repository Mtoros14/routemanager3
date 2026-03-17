
geotab.addin.routemanager2 = function (api, state) {

    return {

        initialize: function (api, state, callback) {

            window.geotabApi = api;
            window.geotabMap = state.map;

            console.log("RouteManager Pro initialized");

            if (window.geotabMap && geotabMap.addListener) {
                geotabMap.addListener("click", function (e) {

                    const lat = e.latLng.lat();
                    const lng = e.latLng.lng();

                    window.postMessage({
                        type: "mapClick",
                        lat: lat,
                        lng: lng
                    }, "*");

                });
            }

            callback();
        },

        focus: function () {
            console.log("RouteManager focused");
        },

        blur: function () {
            console.log("RouteManager blurred");
        }
    };
};
