sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageBox"
],
    /**
       * @param {typeof sap.ui.core.mvc.Controller} Controller
       */
    function (Controller, Filter, FilterOperator, MessageBox) {
        "use strict";
        return Controller.extend("zbreimess.controller.View1", {
            onInit: function () {

            },
            /**
            * Event triggered on click on Tile
            * @param {*} oEvent 
            */
            onTilePress: function (oEvent) {

                //selected item
                var oSelectedObject = oEvent.getSource().getBindingContext("ReimModel").getObject();


                // get a handle on the global XAppNav service
                var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
                var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
                    target: {
                        semanticObject: oSelectedObject.Semantic,//
                        action: oSelectedObject.Action
                    }
                })) || ""; // generate the Hash to display a Payroll app
                oCrossAppNavigator.toExternal({
                    target: {
                        shellHash: hash
                    }
                }); // navigate to Payroll Related Request App
            },

            /**
             ** Event triggered on Search liveChange
             *
             */
            onSearchChange: function (oEvt) {
                var oVal = oEvt.getSource().getValue(),
                    aFilters = [],
                    oBinding = this.getView().byId("idFlex").getBinding("items");
                if (oVal.length > 0) {
                    aFilters.push(new Filter("header", FilterOperator.Contains, oVal));
                }
                oBinding.filter(aFilters);
            }
        });
    });

