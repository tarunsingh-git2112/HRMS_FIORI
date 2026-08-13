sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/core/Fragment"
], function (Controller, History, Fragment) {
    "use strict";

    return Controller.extend("zbreimrequest.controller.BaseController", {

        getModel: function () {
            return this.getOwnerComponent().getModel();
        },

        setModel: function (oModel, sName) {
            return this.getView().setModel(oModel, sName);
        },

        getResourceBundle: function () {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle();
        }


    });
});