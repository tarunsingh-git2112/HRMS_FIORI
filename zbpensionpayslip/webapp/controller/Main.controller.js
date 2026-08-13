sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
  ],
      /**
       * @param {typeof sap.ui.core.mvc.Controller} Controller
       */
    function (Controller, JSONModel) {
      "use strict";
      var MainLocalMDL;
      return Controller.extend("zbpensionpayslip.controller.Main", {
        onInit: function () {
          MainLocalMDL = new JSONModel([]);
          this.getView().setModel(MainLocalMDL, "MainLocalMDL");
          MainLocalMDL.setSizeLimit("10000");
          var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
          oRouter.attachRouteMatched(this.routeMatched, this);
        },
  
        // To show current selected view (when page is refreshed)
        routeMatched: function (oEvent) {
          var oParameters = oEvent.getParameters();
          var sRouteName = oParameters.name; // Our route name
          if (sRouteName === "Payslip") {
            this.onPressPayslip();
          }
        },
  
        onPressPayslip: function () {
          var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
          oRouter.navTo("Payslip");
          this.getOwnerComponent().getRouter().navTo("Payslip");
          this.getView().getModel("oGlobalModel").setProperty("/Layout", "TwoColumnsMidExpanded");
          this.getView().getModel("MainLocalMDL").setProperty("/PayslipBtnType", "Emphasized");
        }
      });
    });
  