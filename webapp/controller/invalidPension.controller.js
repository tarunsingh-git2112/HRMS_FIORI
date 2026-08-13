sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Text",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/library"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, Dialog, Label, Text, TextArea, Button, MobileLibrary) {
        "use strict";
        var PfNo, sOthersPerrn;
        return Controller.extend("zpensionapprover.controller.invalidPension", {
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('invalidPension').attachPatternMatched(this._onObjectMatched, this);
                // if (sap.ushell) {
                //     var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                //     if(fnGetuser!== "DEFAULT_USER"){
                //         PfNo = fnGetuser.substring(2, 7);
                //     }
                //     else {
                //         PfNo = "00018018";
                //     }                  
                // }
                // else {
                //     PfNo = "00018018";
                // }
                // sOthersPerrn = "";
                // this.header = this.getView().byId("ObjectPageLayout");
                // var path = "/ApprListHeadSet(ApproverPfNo='" + PfNo + "',OtherPfNo='" + sOthersPerrn + "')";
                // this.header.bindElement({
                //     path: path,
                //     events: {
                //         dataReceived: function (oEvent) {
                //             if (oEvent.getParameter("error")) { }
                //             else {                                
                //             }
                //         }
                //     }
                // });
            },
            _onObjectMatched: function (oEvent) {
                var that = this;
                sap.ui.core.BusyIndicator.show();

                var invalidPensionLocalMDL = new sap.ui.model.json.JSONModel();
                invalidPensionLocalMDL.setData([]);
                this.getView().setModel(invalidPensionLocalMDL, "invalidPensionLocalMDL");

                var PaydetailsMDL = new sap.ui.model.json.JSONModel();
                PaydetailsMDL.setData([]);
                this.getView().setModel(PaydetailsMDL, "PaydetailsMDL");

                var AttachModel = new sap.ui.model.json.JSONModel();
                AttachModel.setData([]);
                this.getView().setModel(AttachModel, "AttachModel");

                this.Headerdata = [];
                var ReqId = oEvent.getParameter('arguments').RequestId;
                // var ReqId = "IP2022030212052028477";
                var PerId = Number(oEvent.getParameter('arguments').PfNo).toString();
                // var PerId = "28477";
                this.getView().getModel("InvalidPensionModel").read("/HeaderSet(Pernr='" + PerId + "',RequestId='" + ReqId + "')", {
                    urlParameters: {
                        "$expand": "Pension,AttachmentSet,PayDetails"
                    },
                    success: function (oData, response) {
                        debugger;
                        sap.ui.core.BusyIndicator.hide();
                        this.Headerdata.push(oData);
                        this.getView().getModel("invalidPensionLocalMDL").setData(oData);
                        this.getView().getModel("AttachModel").setData(oData.AttachmentSet.results);
                        this.getView().getModel("PaydetailsMDL").setData(oData.PayDetails.results);
                        this.getView().byId("idinput").setValue(oData.Pension.RowsTotal);
                        this.getView().byId("idAvg").setValue(oData.Pension.AvgRowTotal);
                        this.getView().byId("idPensBasic").setValue(oData.Pension.PensionBasic);
                        this.getView().byId("idCommBasic").setValue(oData.Pension.CommutationBasic);
                        this.getView().byId("idCommAmount").setValue(oData.Pension.CommutationAmount);
                        this.getView().byId("idPercentage").setValue(oData.Pension.Percentage);
                        this.getView().byId("idPerPensBasic").setValue(oData.Pension.PercentagePensionBasic);
                        if (oData.InputFlag === true) {
                            this.getView().byId("idPercentage").setEditable(true);
                            this.getView().byId("idAdd").setEnabled(true);

                        } else {
                            this.getView().byId("idPercentage").setEditable(false);
                            this.getView().byId("idAdd").setEnabled(false);
                        }

                    }.bind(this),
                    error: function (error, response) {
                        sap.ui.core.BusyIndicator.hide();
                        var data = JSON.parse(error.responseText);
                        var msg = data.error.message.value;
                        sap.m.MessageBox.error(
                            ReqId + " - " + msg, {
                            title: "Information",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    that.onNavBack();
                                }
                            }
                        });

                    }.bind(this)

                });

            },
            onPressAppr: function () {
                var value = "A";
                this.onUpdatedata(value);

            },
            onUpdatedata: function (value) {
                var that = this;
                sap.ui.core.BusyIndicator.show();
                this.getView().byId("idBtnApprove").setEnabled(false);
                this.Headerdata[0].Pension.RequestStatus = value;
                this.Headerdata[0].Pension.RejectionReason = "";
                //   this.Headerdata[0].Pension.RowsTotal= this.getView().byId("idinput").getValue();
                //   this.Headerdata[0].Pension.AvgRowTotal= this.getView().byId("idAvg").getValue();
                //   this.Headerdata[0].Pension.PensionBasic= this.getView().byId("idPensBasic").getValue();
                //   this.Headerdata[0].Pension.CommutationBasic= this.getView().byId("idCommBasic").getValue();
                //   this.Headerdata[0].Pension.CommutationAmount= this.getView().byId("idCommAmount").getValue();
                //   this.Headerdata[0].Pension.Percentage= this.getView().byId("idPercentage").getValue();
                //   this.Headerdata[0].Pension.PercentagePensionBasic= this.getView().byId("idPerPensBasic").getValue();
                var oModel = this.getView().getModel("InvalidPensionModel");
                oModel.setUseBatch(false);
                oModel.create("/HeaderSet", this.Headerdata[0], {
                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        that.getView().byId("idBtnApprove").setEnabled(true);
                        sap.m.MessageBox.success(
                            "Request has been Approved", {
                            title: "Information",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    that.onNavBack();
                                }
                            }
                        });
                    }.bind(this),
                    error: function (error, response) {
                        sap.ui.core.BusyIndicator.hide();
                        that.getView().byId("idBtnApprove").setEnabled(true);
                        sap.m.MessageToast.show("Error");
                        var data = JSON.parse(error.responseText);
                        if (data) {
                            var Mssg = data.error.message.value;
                            that.onfunctionerror(Mssg);
                        }
                    }.bind(this)

                });
            },
            onPressRejectcall: function (rejecttxt) {
                var that = this;
                sap.ui.core.BusyIndicator.show();
                var value = "R";
                this.Headerdata[0].Pension.RequestStatus = value;
                this.Headerdata[0].Pension.RejectionReason = rejecttxt;
                var oModel = this.getView().getModel("InvalidPensionModel");
                oModel.setUseBatch(false);
                oModel.create("/HeaderSet", this.Headerdata[0], {
                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageBox.success(
                            "Request has been Rejected", {
                            title: "Information",
                            actions: [sap.m.MessageBox.Action.OK],
                            onClose: function (oAction) {
                                if (oAction === "OK") {
                                    that.onNavBack();
                                }
                            }
                        });
                    }.bind(this),
                    error: function (error, response) {
                        sap.ui.core.BusyIndicator.hide();
                        sap.m.MessageToast.show("Error");
                        var data = JSON.parse(error.responseText);
                        if (data) {
                            var Mssg = data.error.message.value;
                            that.onfunctionerror(Mssg);
                        }
                    }.bind(this)

                });
            },
            onfunctionerror: function (mesg) {
                var that = this;
                sap.m.MessageBox.error(
                    mesg, {
                    title: "Information",
                    actions: [sap.m.MessageBox.Action.OK],
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onNavBack();
                        }
                    }
                });
            },
            onPressReject: function () {
                var self = this;
                var oView = self.getView();
                var oDialog = new Dialog({
                    title: 'Reject PF',
                    type: 'Message',
                    content: [
                        new Label({
                            text: 'Reject PF',
                            labelFor: 'rejectDialogTextarea'
                        }),
                        new TextArea('rejectDialogTextarea', {
                            width: '100%',
                            placeholder: 'Add note',
                            maxLength: 30,
                            showExceededText: true
                        })
                    ],
                    beginButton: new Button({
                        type: MobileLibrary.ButtonType.Reject,
                        text: 'Reject',
                        press: function () {
                            self._sAprComments = sap.ui.getCore().byId('rejectDialogTextarea').getValue();

                            if (self._sAprComments.trim() === "") {
                                sap.ui.getCore().byId('rejectDialogTextarea').setValueState("Error");
                            } else {
                                sap.ui.getCore().byId('rejectDialogTextarea').setValueState("None");
                                oDialog.close();
                                self.onPressRejectcall(self._sAprComments);

                            }
                        }
                    }),
                    endButton: new Button({
                        text: 'Cancel',
                        press: function () {
                            oDialog.close();
                        }
                    }),
                    afterClose: function () {
                        oDialog.destroy();
                    }
                });

                oDialog.open();
            },
            handleLinkPress: function (oEvent) {
                var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
                window.open(obj.Uri);
            },
            onNavBack: function () {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("View1");
            },
            onAddItem: function (oEvent) {
                debugger;
                this.getView().getModel("PaydetailsMDL").getData().push({
                    MonthYear: "",
                    LossWithoutPay: "",
                    BasicPay: "",
                    FixPersonalPay: "",
                    ProfQualifiPay: "",
                    SpecialPay: "",

                    TempPayNoOfDays: "",
                    TempPayAmount: "",
                    Edit: true

                })
                this.getView().getModel("PaydetailsMDL").refresh();
            },
            fnSelectionChange: function (oEvent) {
                var oEditableValue = this.getView().byId("idPayHistoryTable").getSelectedItem().getBindingContext("PaydetailsMDL").getProperty("Edit");
                if (oEditableValue === false) {
                    // sap.m.MessageBox.show("Rows added by approver can be deleted.");
                    this.getView().byId("idDelete").setEnabled(false);
                    this.getView().byId("idPayHistoryTable").removeSelections(true);
                    return;
                } else {
                    this.getView().byId("idDelete").setEnabled(true);
                }

            },
            fnChangeValue: function (oEvent) {
                debugger;
                var oModelData = this.getView().getModel("PaydetailsMDL").getData();
                var oModelLength = oModelData.length;
                var arrTotalAmount = [];
                var oModel = [];
                oModel = oModelData;
                var path = oEvent.getSource().getBindingContext("PaydetailsMDL").getPath();
                var oValue = oEvent.getSource().getValue();
                var oSplitPath = path.split("/")[1];
                if (oModelData[oSplitPath].BasicPay === "") {
                    var BasicPay = "0";

                } else {
                    BasicPay = oModelData[oSplitPath].BasicPay;
                }
                if (oModelData[oSplitPath].FixPersonalPay === "") {

                    var FixPersonalPay = "0";

                } else {
                    FixPersonalPay = oModelData[oSplitPath].FixPersonalPay;
                }
                if (oModelData[oSplitPath].ProfQualifiPay === "") {

                    var ProfQualifiPay = "0";

                } else {
                    ProfQualifiPay = oModelData[oSplitPath].ProfQualifiPay;
                }
                if (oModelData[oSplitPath].SpecialPay === "") {

                    var SpecialPay = "0";
                } else {
                    SpecialPay = oModelData[oSplitPath].SpecialPay;
                }
                if (oModelData[oSplitPath].TempPayAmount === "") {

                    var TempPayAmount = "0";
                } else {
                    TempPayAmount = oModelData[oSplitPath].TempPayAmount;
                }

                var oRowTotal = parseFloat(BasicPay) + parseFloat(FixPersonalPay) + parseFloat(ProfQualifiPay) + parseFloat(SpecialPay) + parseFloat(TempPayAmount);
                this.getView().getModel("PaydetailsMDL").setProperty(path + "/RowTotal", oRowTotal);

                this.fngetTotalRowAmount();


            },
            fngetTotalRowAmount: function () {
                var oModelData = this.getView().getModel("PaydetailsMDL").getData();
                var oModelLength = oModelData.length;
                var arrTotalAmount = [];
                for (var i = 0; i < oModelLength; i++) {
                    arrTotalAmount.push(parseFloat(oModelData[i].RowTotal));
                }


                this.sum(arrTotalAmount);
            },
            fnGetPensionBasic: function () {
                debugger;
                var oActiveYears = parseFloat(this.getView().getModel("PLocalMDL").getData().Pension.ActiveServiceYears);
                if (oActiveYears >= 33) {
                    this.getView().byId("idPensBasic").setValue((this.oAvgAMount / 2).toFixed(2));
                    this.getView().byId("idPerPensBasic").setValue(this.getView().byId("idPensBasic").getValue() * (100 / 100).toFixed(2));
                    this.fnCommutationBasic();
                } else if (oActiveYears < 33) {
                    this.getView().byId("idPensBasic").setValue(((this.oAvgAMount / 2 * oActiveYears) / 33).toFixed(2));
                    this.getView().byId("idPerPensBasic").setValue(this.getView().byId("idPensBasic").getValue() * (100 / 100).toFixed(2));
                    this.fnCommutationBasic();
                }
            },
            fnCommutationBasic: function () {
                var pensionFraction = this.getView().getModel("invalidPensionLocalMDL").getData().Pension.PensionFraction;
                var pensionFraction2 = this.getView().getModel("invalidPensionLocalMDL").getData().Pension.FractionPension2;
                var commutationBasic = Math.floor((parseFloat(this.getView().byId("idPensBasic").getValue()) * parseFloat(pensionFraction)) / parseFloat(pensionFraction2));
                if (commutationBasic !== NaN) {
                    this.getView().byId("idCommBasic").setValue(commutationBasic.toFixed(2));
                } else {
                    this.getView().byId("idCommBasic").setValue(0);
                }
                this.fnCommutationAmount();
            },
            fnCommutationAmount: function () {
                var commutationFractor = parseFloat(this.getView().getModel("invalidPensionLocalMDL").getData().Pension.CommutationFactor);
                var CommutationAmount = Math.ceil(this.getView().byId("idCommBasic").getValue * 12 * commutationFractor);
                if (isNaN(CommutationAmount) === false) {
                    this.getView().byId("idCommAmount").setValue(CommutationAmount.toFixed(2));
                }
                else {
                    this.getView().byId("idCommAmount").setValue(0);
                }



            },
            fnGetAverage: function () {
                var oFinalToalAmount = this.getView().byId("idinput").getValue();
                this.oAvgAMount = oFinalToalAmount / 10;
                this.getView().byId("idAvg").setValue(this.oAvgAMount.toFixed(2));
                this.fnGetPensionBasic();

            },
            sum: function (a) {
                if (a.length !== 0) {
                    var sum = a.reduce(function (a, b) { return a + b; });
                    this.getView().byId("idinput").setValue(sum.toFixed(2));
                    this.fnGetAverage();
                } else {
                    this.getView().byId("idinput").setValue("0");

                }
            },
            fnChangePercentage: function () {
                var oPercentage = this.getView().byId("idPercentage").getValue();
                if (oPercentage !== this.getView().getModel("PLocalMDL").getData().Pension.Percentage) {
                    var oPercentageBasicPay = this.getView().byId("idPerPensBasic").getValue();
                    var finalPercentangeBasicPay = parseFloat(oPercentage / 100) * oPercentageBasicPay;
                    this.getView().byId("idPerPensBasic").setValue(finalPercentangeBasicPay.toFixed(2));
                } else {
                    this.getView().byId("idPerPensBasic").setValue(this.getView().byId("idPensBasic").getValue());
                }


            },

            fnDateChange: function (oEvent) {
                debugger;
                var oDateValue = oEvent.getSource().getValue().split(",")[0];
                var oYear = oEvent.getSource().getValue().split(",")[1];
                if (oDateValue === "01") {
                    oEvent.getSource().setValue("January" + "," + oYear);
                }
                else if (oDateValue === "02") {
                    oEvent.getSource().setValue("February" + "," + oYear);
                }
                else if (oDateValue === "03") {
                    oEvent.getSource().setValue("March" + "," + oYear);
                }
                else if (oDateValue === "04") {
                    oEvent.getSource().setValue("April" + "," + oYear);
                }
                else if (oDateValue === "05") {
                    oEvent.getSource().setValue("May" + "," + oYear);
                }
                else if (oDateValue === "06") {
                    oEvent.getSource().setValue("June" + "," + oYear);
                }
                else if (oDateValue === "07") {
                    oEvent.getSource().setValue("July" + "," + oYear);
                }
                else if (oDateValue === "08") {
                    oEvent.getSource().setValue("August" + "," + oYear);
                }
                else if (oDateValue === "09") {
                    oEvent.getSource().setValue("September" + "," + oYear);
                }
                else if (oDateValue === "10") {
                    oEvent.getSource().setValue("October" + "," + oYear);
                }
                else if (oDateValue === "11") {
                    oEvent.getSource().setValue("November" + "," + oYear);
                }
                else if (oDateValue === "12") {
                    oEvent.getSource().setValue("December" + "," + oYear);
                }
            },
            onDeleteItem: function () {
                var selectedItem = this.getView().byId("idPayHistoryTable").getSelectedItem().getBindingContext("PaydetailsMDL").getPath().split("/")[1];
                var oModel = this.getView().getModel("PaydetailsMDL");
                var oData = oModel.getData();
                oData.splice(selectedItem, 1);
                this.getView().getModel("PaydetailsMDL").setData(oData);
                this.fngetTotalRowAmount();


            }


        });
    });

