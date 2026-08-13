sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "zpensionapprover/model/formatter",
    "sap/m/MessageBox"

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, formatter, MessageBox) {
        "use strict";

        var that, PfNo, sOthersPerrn, oApprlistModel, oHisModel;
        return Controller.extend("zpensionapprover.controller.View1", {
            formatter: formatter,
            onInit: function () {
                that = this;
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    return;
                }
                this.getOwnerComponent().getRouter().getRoute('View1').attachPatternMatched(this._onObjectMatched, this);
                oApprlistModel = new sap.ui.model.json.JSONModel();
                oApprlistModel.setData([]);
                this.getView().setModel(oApprlistModel, "oApprlistModel");

                oHisModel = new sap.ui.model.json.JSONModel();
                oHisModel.setData([]);
                this.getView().setModel(oHisModel, "oHisModel");

                if (sap.ushell) {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    if (fnGetuser !== "DEFAULT_USER") {
                        PfNo = fnGetuser.substring(2, 7);
                    }
                    else {
                        // PfNo = "32487";
                        // PfNo = "22154";
                        // PfNo = "32944";
                        // PfNo = "16415";
                        // PfNo = "33336";
                        // PfNo = "25468"; //2nd level
                        // PfNo = "20150";
                        // PfNo = "32944";
                        // PfNo = "13067";
                        // PfNo = "24301"; //3rd level
                        // PfNo = "28339"; //3rd level
                        // PfNo = "32199"; 
                        // PfNo = "24916"; 
                        // PfNo = "31125"; 
                        // PfNo = "32944"; 
                        // PfNo = "15440"; 
                        PfNo = "33343";
                        // PfNo = "25801"; 
                    }
                }
                else {
                    //   PfNo = "33336";
                    //   PfNo = "16415";
                    //   PfNo = "32487";
                    //   PfNo = "24301";
                    //   PfNo = "28339";
                    // PfNo = "25468";
                    // PfNo = "20150";
                    // PfNo = "32944";
                    // PfNo = "33343";
                    // PfNo = "32963";
                    // PfNo = "13067";
                    // PfNo = "22154";
                    // PfNo = "32199";
                    // PfNo = "23690";
                    // PfNo = "24916";
                    // PfNo = "31125";
                    // PfNo = "32944";
                    // PfNo = "15440";
                    // PfNo = "25801";
                }
                sOthersPerrn = "";
                this.header = this.getView().byId("ObjectPageLayout");
                var path = "/ApprListHeadSet(ApproverPfNo='" + PfNo + "',OtherPfNo='" + sOthersPerrn + "')";
                this.header.bindElement({
                    path: path,
                    events: {
                        dataReceived: function (oEvent) {
                            if (oEvent.getParameter("error")) { }
                            else {

                            }
                        }
                    }
                });

                this.oServiceModel = this.getOwnerComponent().getModel();
                var oFilters = new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.EQ, PfNo);
                var mParameters = {};
                mParameters.filters = [oFilters];
                mParameters.success = function (oData, response) {
                    this.getView().getModel("oApprlistModel").setData(oData.results);
                }.bind(this),
                    mParameters.error = function (err) {

                    }
                this.oServiceModel.read("/ApprovalListSet", mParameters);

            },

            _onObjectMatched: function () {
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    return;
                }
                oApprlistModel = new sap.ui.model.json.JSONModel();
                oApprlistModel.setData([]);
                this.getView().setModel(oApprlistModel, "oApprlistModel");
                // if (sap.ushell) {
                //     var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                //     if(fnGetuser!== "DEFAULT_USER"){
                //         PfNo = fnGetuser.substring(2, 7);
                //     }
                //     else {
                //     //   PfNo = "32963";
                //     //   PfNo = "33343";
                //     //   PfNo = "32487";
                //     //   PfNo = "16415";

                //     }                  
                // }
                // else {
                // //   PfNo = "32963";
                // //   PfNo = "25468";
                //   PfNo = "24301";
                // //   PfNo = "33336";
                // // PfNo = "33343";

                // }
                // sOthersPerrn = "";
                // this.getView().byId("idApprTable").getBinding("items").filter([]);
                this.getView().getModel("oApprlistModel").setData([]);
                this.getView().getModel("oApprlistModel").refresh();
                var filters = [];
                filters.push(new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.EQ, PfNo));
                sap.ui.core.BusyIndicator.show(0);
                this.getView().getModel().read("/ApprovalListSet", {
                    filters: filters,
                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        this.getView().getModel("oApprlistModel").setData(oData.results);
                    }.bind(this),
                    error: (this._fBackEndInvocationError)
                });

            },

            onChangeSection: function (oEvent) {
                var oTab = that.getView().byId("ObjectPageLayout").getSelectedSection();

                if (oTab.includes("idLView")) {
                    that._onObjectMatched();
                }

                if (oTab.includes("idHView")) {
                    that._fnHistoryList();
                }

            },

            // History List Call
            _fnHistoryList: function () {
                sap.ui.core.BusyIndicator.show(0);

                var filters = [],
                    oBackEndModel = this.getOwnerComponent().getModel("PLEncashModel");
                filters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, PfNo));
                oBackEndModel.read("/HistorySet", {
                    filters: filters,
                    success: (this._fGetHistorySuccess),
                    error: (this._fBackEndInvocationError)
                });

            },

            // History Success Call
            _fGetHistorySuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("oHisModel").setData(oData.results);

                let sRowlen = that.getView().getModel("oHisModel").getData().length;
                that.getView().getModel("oGlobalModel").setProperty("/Rowlen", sRowlen);

            },

            onAttachPress: function (oEvent) {
                // debugger;

                let sRowID = oEvent.getSource().oParent.sId.split('-')[oEvent.getSource().oParent.sId.split('-').length - 1];
                let iTableRowIndex = Number(sRowID.slice(3));

                // var sReqId = oHisModel.getData()[iTableRowIndex].Reqid, (17.01.25)
                //iLoginPernr = oHisModel.getData()[iTableRowIndex].Pernr,

                // (17.01.25) Bug fixing Pernr and Request Id is passing wrong
                var path = oEvent.getSource().getBindingContext("oHisModel").getPath().split("/")[1],
                    sReqId = oEvent.getSource().getModel("oHisModel").oData[path].Reqid,
                    iLoginPernr = oEvent.getSource().getModel("oHisModel").oData[path].Pernr,
                    FName = oHisModel.getData()[iTableRowIndex].FileName,
                    type = 'S';

                var sServiceURL = this.getView().getModel("PLEncashModel").sServiceUrl;
                var url = sServiceURL + "/AttachmentSet(Pernr='" + iLoginPernr + "',ReqId='" + sReqId + "',FileName='" + FName + "',Flag='" + type + "')/$value";
                window.open(url);
            },

            onPress: function (oEvent) {
                var Obj = oEvent.getSource().getBindingContext("oApprlistModel").getObject();
                var RequestId = Obj.RequestId;
                var PfNo = Obj.RequestorPfNo;
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                var oTerminalBenType = Obj.TerminalbenType.toUpperCase();
                if (oTerminalBenType.includes("PF") === true) {

                    oRouter.navTo("PF", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("CRS") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("SUPER") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("VRS") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("RESIGNATION") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("COMPULSORY") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("PROVISIONAL") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("COMPASSIONATE") === true) {
                    RequestId = RequestId + "-" + Obj.TerminalbenType;
                    oRouter.navTo("crsPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("FAMILY") === true) {
                    oRouter.navTo("FamilyPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("DECEASED") === true) {
                    oRouter.navTo("DeceasedPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("INVALID") === true) {
                    oRouter.navTo("invalidPension", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("LIFE") === true) {
                    oRouter.navTo("LifeCertificate", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("RETIREE COMMUTATION") === true) {
                    oRouter.navTo("RetireeCom", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }
                else if (oTerminalBenType.includes("PL") === true) {
                    oRouter.navTo("pleExit", {
                        RequestId: RequestId,
                        PfNo: PfNo
                    });
                }

            },

            //Commented as it's not used anymore (13.10.2023)
            // onLiveSearchTable:function(oEvent){
            //     var aFilter = [];
            //     var oFilter = [];
            //     var sValue = oEvent.getParameters().newValue.trim();
            // oFilter.push(new sap.ui.model.Filter("RequestId", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.Contains, sValue));
            //  oFilter.push(new sap.ui.model.Filter("ApproverName", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("RequestorPfNo", sap.ui.model.FilterOperator.Contains, sValue));
            //  oFilter.push(new sap.ui.model.Filter("ReqName", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("TbDate", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("TerminalbenType", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("ClaimformType", sap.ui.model.FilterOperator.Contains, sValue));
            // oFilter.push(new sap.ui.model.Filter("ClaimStatus", sap.ui.model.FilterOperator.Contains, sValue));

            // aFilter.push(new sap.ui.model.Filter(oFilter, false));

            //     if(sValue){
            //     this.getView().byId("idApprTable").getBinding("items").filter(aFilter);
            // }
            // else{
            //      var filters = [];
            //      if (sap.ushell) {
            //         var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
            //         if(fnGetuser!== "DEFAULT_USER"){
            //             Pfno = fnGetuser.substring(2, 7);
            //         }
            //         else {
            //             // Pfno = "00023933";
            //             // "00000023933";

            //         } 


            //     }
            //     else {
            //        var Pfno = "00000023933";
            //     }
            //     filters.push(new sap.ui.model.Filter("ApproverPfNo", sap.ui.model.FilterOperator.EQ, Pfno));
            //     this.getView().byId("idApprTable").getBinding("items").filter(filters.length === 0 ? filters : new sap.ui.model.Filter(filters, false));

            // }
            // },

            //Error call fn
            _fBackEndInvocationError: function (oData, response) {

                sap.ui.core.BusyIndicator.hide();
                var sMsg;
                try {
                    if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                        sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                    } else {
                        sMsg = oData.responseText;
                    }
                } catch (error) {
                    sMsg = oData.responseText;
                }
                sap.m.MessageBox.error(sMsg);
            }
        });
    });
