sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("ui5.walkthrough.controller.App", {
        onInit() {
        },

        onClearPress: function () {
            this.byId("input0").setValue("");         // Name
            this.byId("_IDGenInput").setValue("");    // Street
            this.byId("_IDGenInput1").setValue("");   // Street No
            this.byId("_IDGenInput2").setValue("");   // ZIP
            this.byId("_IDGenInput3").setValue("");   // City
            this.byId("_IDGenSelect").setSelectedKey(""); // Country
        }


    });
});
