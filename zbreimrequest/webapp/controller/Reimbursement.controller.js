sap.ui.define([
        "sap/ui/core/mvc/Controller",
        'sap/ui/model/json/JSONModel',
        "zbreimrequest/controller/BaseController",
        "sap/ui/model/Filter",
        "sap/ui/model/FilterOperator",
        'sap/m/MessageBox',
        'sap/m/MessageToast',
        "sap/ui/core/routing/History",
        'sap/m/Dialog',
        'sap/m/Button',
        'sap/m/ButtonType',
        'sap/m/Text',
        "sap/m/Label",
        "sap/m/TextArea",
        "sap/m/library",
        'sap/ui/layout/form/SimpleForm',
        "../model/formatter",
    ],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, BaseController, Filter, FilterOperator, MessageBox, MessageToast, History, Dialog, Button, ButtonType, Text, Label, TextArea, MobileLibrary, SimpleForm, formatter) {
        "use strict";
        var that, oDialog1, sEmpID = '',
            masName, sReimType1, MobileEligibity, monthymotEligiblity, sPernr, ReimbType;
        return BaseController.extend("zbreimrequest.controller.Reimbursement", {
            formatter: formatter,
            onInit: function () {

                // Added for IOS Adi__(24.09.2025)

                var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

                if (isIOS) {
                    var oToolbar = this.byId("idFooterToolbar");
                    if (oToolbar) {
                        oToolbar.removeAllContent();

                        var oHBox = new sap.m.HBox({
                            justifyContent: "Center",
                            width: "100%",
                            items: [
                                new sap.m.Button({
                                    text: this.getView().getModel("i18n").getProperty("Submit"),
                                    type: "Emphasized",
                                    visible: "{ViewModel>/SubmitBtnVisible}",
                                    press: this._onSubmitBtnPress.bind(this),
                                    layoutData: new sap.m.FlexItemData({
                                        styleClass: "iosButtonSpacing"
                                    })
                                }),
                                new sap.m.Button({
                                    text: "Submit",
                                    type: "Emphasized",
                                    visible: "{ViewModel>/SubmitBtn_FuelLevel0to4Visible}",
                                    press: this._onSubmitBtnPress_FuelLevel0to4.bind(this),
                                    layoutData: new sap.m.FlexItemData({
                                        styleClass: "iosButtonSpacing"
                                    })
                                }),
                                new sap.m.Button({
                                    text: this.getView().getModel("i18n").getProperty("Cancel"),
                                    type: "Ghost",
                                    visible: "{ViewModel>/CancelBtn}",
                                    press: this._onCancelBtnPress.bind(this),
                                    layoutData: new sap.m.FlexItemData({
                                        styleClass: "iosButtonSpacing"
                                    })
                                })
                            ]
                        });

                        oToolbar.addContent(oHBox);
                    }
                }
                this._onInitAppData();
            },

            //Begin of code changes for Mobile Compatible logic
            getSplitContObj: function () {
                var result = this.byId("idSplitApp");
                if (!result) {
                    Log.error("SplitApp object can't be found");
                }
                return result;
            },

            onPressDetailBack: function () {
                this.getSplitContObj().backMaster();
            },
            //End of code changes for Mobile Compatible logic

            _onPetrolReimPress: function (oEvent) {
                //Begin of code changes for Mobile Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for mobile
                }
                //End of code changes for Mobile Compatible logic

                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                // var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                // sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });

                // this._onPetrolReimPressData();
            },

            _onEVReimPress: function (oEvent) {
                //Begin of code changes for Electric vehicle Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for mobile
                }
                //End of code changes for Electric vehicle Compatible logic

                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                // var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                // sPernr = fnGetuser.substring(2, 7);
                 sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onEVReimPressData();

            },

            _onNewsPaperReimPress: function (oEvent) {
                //Begin of code changes for Mobile Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for mobile
                }
                //End of code changes for Mobile Compatible logic
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                // var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                // sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onNewsPaperReimPressData();

            },

            _onMobileBillReimPress: function (oEvent) {
                //Begin of code changes for Mobile Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for mobile
                }
                //End of code changes for Mobile Compatible logic
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onMobileBillReimPressData();

            },

            _onInternetBillReimPress: function (oEvent) {
                //Begin of code changes for Internet Bill Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for Internet Bill
                }
                //End of code changes for Internet Bill Compatible logic
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onInternetBillReimPressData();

            },

            _onHMEPress: function (oEvent) {
                //Begin of code changes for House Maintenance Expense Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for House Maintenance Expense
                }
                //End of code changes for House Maintenance Expense Compatible logic
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onHMEPressData();

            },

            _onRefPress: function (oEvent) {

                //Begin of code changes for Refreshment Maintenance Expense Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for Refreshment Expense
                }
                //End of code changes for Refreshment Maintenance Expense Compatible logic
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);
                sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onRefPressData();

            },

            // Disability Button Call
            _onDisPress: function (oEvent) {
                //Begin of code changes for Disability Compatible logic
                if (sap.ui.Device.system.phone) {
                    this.getSplitContObj().toDetail(this.createId("detail")); //added for Disability
                }
                //End of code changes for Disability Compatible logic
                // }
                //To identify the reimbursement type
                ReimbType = oEvent.getSource().mProperties.text;
                // Call to OTP triggering
                var aFilters = [];
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);
                 sPernr = "20150";
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
                // this._onDisPressData();

            },

            _onbomHeaderSuccess: function (oData, oRes) {
                debugger;
                this.getView().setBusy(false);
                that = this;
                ReimbType;
                var url = window.location.href.split('#')[0];
                if ((oData.results[0].Status == "LOGOUT") && (sap.ui.Device.system.phone) || (oData.results[0].Status == "LOGOUT") && (url.includes("testbomhrms.bankofmaharashtra.bank.in")) || (oData.results[0].Status == "LOGOUT") && (url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                    that.OTP();
                } else {
                    if (ReimbType == "Fuel Bill") {
                        this._onPetrolReimPressData();
                    } else if (ReimbType == "Newspaper Bill") {
                        this._onNewsPaperReimPressData();
                    } else if (ReimbType == "Mobile Bill") {
                        this._onMobileBillReimPressData();
                    } else if (ReimbType == "High Speed Internet Bill") {
                        this._onInternetBillReimPressData();
                    } else if (ReimbType == "House Maintenance Expense") {
                        this._onHMEPressData();
                    } else if (ReimbType == "E-VEHICLE") {
                        this._onEVReimPressData();
                    } else if (ReimbType == "Refreshment") {
                        this._onRefPressData(); //Refreshment Schame
                    } else if (ReimbType == "Additional Financial Assistance for PWD") {
                        this._onDisPressData(); //Disability Scheme
                    }
                }
            },
            onNavBack: function () {
                var sPreviousHash = History.getInstance().getPreviousHash();
                if (sPreviousHash !== undefined) {
                    // eslint-disable-next-line sap-no-history-manipulation
                    history.go(-1);
                } else {
                    this.getOwnerComponent().getRouter().navTo("RouteReimbursement", {}, true);
                }
            },
            OTP: function () {
                var self = this;
                var oView = self.getView();
                var oDialog = new Dialog({
                    title: '',
                    type: 'Message',
                    content: [
                        new Text({
                            text: 'Validate Captcha and OTP',
                            labelFor: 'sOTP'
                        }),
                    ],
                    beginButton: new Button({
                        type: MobileLibrary.ButtonType.Yes,
                        text: 'OK',
                        press: function () {
                            oDialog.destroy();
                            that._fOTPSuccess();
                        }
                    }),
                    endButton: new Button({
                        text: 'Back',
                        press: function () {
                            that.onNavToHomePage();
                            oDialog.destroy();
                            // oDialog.close();
                        }
                    }),
                    afterClose: function () {
                        oDialog.destroy();
                    }
                });
                oDialog.open();
            },

            _fOTPSuccess: function () {
                sap.ui.core.BusyIndicator.hide();

                var self = that;
                var oView = self.getView();

                oDialog1 = new Dialog({
                    title: 'Validate your Captcha and OTP',
                    contentWidth: "70%",
                    contentHeight: "70%",
                    content: [
                        new SimpleForm({
                            title: 'Validate your Captcha',
                            layout: "ResponsiveGridLayout",
                            editable: false,
                            labelSpanXL: 3,
                            labelSpanL: 3,
                            labelSpanM: 3,
                            labelSpanS: 12,
                            adjustLabelSpan: true,
                            emptySpanXL: 4,
                            emptySpanL: 4,
                            emptySpanM: 4,
                            emptySpanS: 0,
                            columnsXL: 1,
                            columnsL: 1,
                            columnsM: 1,
                            singleContainerFullSize: false,
                            content: [
                                new TextArea({
                                    editable: false,
                                    id: 'generatecaptcha',
                                }),
                                new Button({
                                    text: 'Refresh',
                                    width: '80%',
                                    id: 'idRefresh',
                                    press: function () {
                                        sap.ui.getCore().byId("idEotp").setVisible(false);
                                        sap.ui.getCore().byId("sOTP").setVisible(false);
                                        sap.ui.getCore().byId("idValidate").setVisible(false);
                                        sap.ui.getCore().byId("captchacheck").setValue("");
                                        var alpha = new Array("A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
                                            "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
                                            "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d",
                                            "e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
                                            "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",
                                            "y", "z");
                                        for (var i = 0; i < 6; i++) {
                                            var a = alpha[Math.floor(Math.random() * alpha.length)];
                                            var b = Math.ceil(Math.random() * 10) + "";
                                            var c = alpha[Math.floor(Math.random() * alpha.length)];
                                            var d = alpha[Math.floor(Math.random() * alpha.length)];
                                            var e = Math.ceil(Math.random() * 10) + "";
                                            var f = alpha[Math.floor(Math.random() * alpha.length)];
                                            var g = alpha[Math.floor(Math.random() * alpha.length)];
                                        }
                                        self.code = a + " " + b + " " + " " + c + " " + d + " " + e + " " + f + " " + g;
                                        self.bCode = self.code.split(" ").join("");
                                        sap.ui.getCore().byId("generatecaptcha").setValue(self.bCode);
                                    }
                                }),
                                new Label({
                                    text: "Please Enter the Captcha"
                                }),
                                new TextArea('captchacheck', {
                                    editable: true,
                                    placeholder: 'Enter Captcha',
                                    liveChange: function () {
                                        $('#captchacheck').on("paste", function (e) {
                                            e.preventDefault();
                                        });

                                    }
                                }),
                                new Button({
                                    text: 'Check',
                                    width: '80%',
                                    id: 'idCheck',
                                    press: function () {
                                        self.Input1 = sap.ui.getCore().byId("generatecaptcha").getValue();
                                        self.Input2 = sap.ui.getCore().byId("captchacheck").getValue();
                                        if (self.Input1 === "") {
                                            sap.m.MessageBox.error("Please enter the captcha");
                                        } else if (self.Input1 === self.Input2) {
                                            sap.m.MessageBox.success("Enter captcha is correct", {
                                                title: "Success",
                                                actions: [sap.m.MessageBox.Action.OK],
                                                EmphasizedAction: sap.m.MessageBox.Action.OK,
                                                onClose: function (oAction) {
                                                    if (oAction === "OK") {
                                                        sap.ui.getCore().byId("captchacheck").setEditable(false);
                                                        sap.ui.getCore().byId("idCheck").setEnabled(false);
                                                        sap.ui.getCore().byId("idRefresh").setEnabled(false);
                                                        var oBackEndModel = that.getOwnerComponent().getModel();
                                                        oBackEndModel.setUseBatch(false);
                                                        sap.ui.core.BusyIndicator.show();

                                                        oBackEndModel.read("/OTPSet(Pernr='" + sPernr + "',OTP_val='')", {
                                                            success: function (oData, response) {
                                                                sap.ui.core.BusyIndicator.hide();
                                                                sap.ui.getCore().byId("idEotp").setVisible(true);
                                                                sap.ui.getCore().byId("sOTP").setVisible(true);
                                                                sap.ui.getCore().byId("idValidate").setVisible(true);
                                                            }.bind(this),
                                                            error: (that._fBackEndInvocationError)
                                                        });
                                                    }
                                                }
                                            });
                                        } else {
                                            sap.m.MessageBox.error("Enter captcha is wrong", {
                                                title: "Error",
                                                actions: [sap.m.MessageBox.Action.OK],
                                                EmphasizedAction: sap.m.MessageBox.Action.OK,
                                                onClose: function (oAction) {
                                                    if (oAction === "OK") {
                                                        sap.ui.getCore().byId("captchacheck").setValue("");
                                                    }
                                                }
                                            });
                                        }
                                    }
                                }),
                                new Label({
                                    text: 'Enter Your OTP',
                                    labelFor: 'otp',
                                    id: 'idEotp',
                                    visible: false
                                }),
                                new TextArea('sOTP', {
                                    width: '100%',
                                    placeholder: 'Enter OTP',
                                    maxLength: 6,
                                    showExceededText: true,
                                    visible: false
                                })
                            ]
                        }),
                    ],
                    beginButton: new Button({
                        type: MobileLibrary.ButtonType.Validate,
                        text: 'Validate',
                        id: 'idValidate',
                        visible: false,
                        press: function () {
                            self._sOTP = sap.ui.getCore().byId('sOTP').getValue();
                            if (self._sOTP == "") {
                                sap.m.MessageBox.error("Please the OTP");
                                return;
                            }
                            var regex = /^([0-9]+\.?[0-9]*|\.[0-9]+)$/;
                            var sVal = self._sOTP;
                            if (regex.test(sVal)) {
                                self._sOTP;
                            } else {
                                sap.m.MessageBox.warning("Incorrect OTP", {
                                    title: "Information",
                                    actions: [MessageBox.Action.OK],
                                    emphasizedAction: sap.m.MessageBox.Action.OK,
                                    onClose: function (oAction) {
                                        if (oAction === "OK") {
                                            var url = window.location.href.split('#')[0];
                                            if ((url.includes("testbomhrms.bankofmaharashtra.bank.in"))) {
                                                window.location.href = "https://testbomhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=220";
                                            }
                                            if ((url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                                                window.location.href = "https://bomstaffhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=420";
                                            }
                                        }
                                    }
                                });
                                return;
                            }
                            var oBackEndModel = that.getOwnerComponent().getModel();
                            oBackEndModel.setUseBatch(false);
                            sap.ui.core.BusyIndicator.show();
                            oBackEndModel.read("/OTPSet(Pernr='" + sPernr + "',OTP_val='" + self._sOTP + "')", {
                                success: (that._fupdateOTPSuccess),
                                error: (that._fBackEndInvocationError)
                            });
                            oDialog1.destroy();
                            // } else {
                            //     sap.m.MessageBox.error("Incorrect OTP", {
                            //         title: "Error",
                            //         actions: [sap.m.MessageBox.Action.OK],
                            //         EmphasizedAction: sap.m.MessageBox.Action.OK,
                            //         onClose: function (oAction) {
                            //             if (oAction === "OK") {
                            //                 window.location.href = "https://testbomhrms.bankofmaharashtra.in:44300/sap/public/bc/icf/logoff?sap-client=220";
                            //             }
                            //         }
                            //     });
                            // }
                        }
                    }),

                    endButton: new Button({
                        text: 'Cancel',
                        press: function () {
                            that.onNavToHomePage();
                            oDialog1.destroy();
                            // oDialog.close();
                        }
                    }),
                    afterClose: function () {
                        oDialog1.destroy();
                    }
                });

                oDialog1.open();
                that.Captcha();
                that.CaptchaCopy();
            },
            Captcha: function () {
                var self = that;
                var alpha = new Array("A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
                    "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
                    "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d",
                    "e", "f", "g", "h", "i", "j", "k", "l", "m", "n",
                    "o", "p", "q", "r", "s", "t", "u", "v", "w", "x",
                    "y", "z");
                for (var i = 0; i < 6; i++) {
                    var a = alpha[Math.floor(Math.random() * alpha.length)];
                    var b = Math.ceil(Math.random() * 10) + "";
                    var c = alpha[Math.floor(Math.random() * alpha.length)];
                    var d = alpha[Math.floor(Math.random() * alpha.length)];
                    var e = Math.ceil(Math.random() * 10) + "";
                    var f = alpha[Math.floor(Math.random() * alpha.length)];
                    var g = alpha[Math.floor(Math.random() * alpha.length)];
                }
                var code = a + " " + b + " " + " " + c + " " + d + " " + e + " " + f + " " + g;
                var bCode = code.split(" ").join("");
                sap.ui.getCore().byId("generatecaptcha").setValue(bCode);
            },

            _fupdateOTPSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                if (oData.Status == "X") {
                    if (ReimbType == "Fuel Bill") {
                        that._onPetrolReimPressData();
                    } else if (ReimbType == "Newspaper Bill") {
                        that._onNewsPaperReimPressData();
                    } else if (ReimbType == "Mobile Bill") {
                        that._onMobileBillReimPressData();
                    } else if (ReimbType == "High Speed Internet Bill") {
                        that._onInternetBillReimPressData();
                    } else if (ReimbType == "House Maintenance Expense") {
                        that._onHMEPressData();
                    } else if (ReimbType == "E-VEHICLE") {
                        that._onEVReimPressData();
                    } else if (ReimbType == "Refreshment") {
                        that._onRefPressData(); //Refreshment Schame
                    } else if (ReimbType == "Additional Financial Assistance for PWD") {
                        that._onDisPressData(); //Disability Scheme
                    }
                } else {
                    sap.m.MessageBox.error("Incorrect OTP", {
                        title: "Error",
                        actions: [sap.m.MessageBox.Action.OK],
                        EmphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                var url = window.location.href.split('#')[0];
                                if ((url.includes("testbomhrms.bankofmaharashtra.bank.in"))) {
                                    window.location.href = "https://testbomhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=220";
                                }
                                if ((url.includes("bomstaffhrms.bankofmaharashtra.bank.in"))) {
                                    window.location.href = "https://bomstaffhrms.bankofmaharashtra.bank.in/sap/public/bc/icf/logoff?sap-client=420";
                                }
                            }
                        }
                    });
                }
            },

            CaptchaCopy: function () {
                $('#captchacheck').on("paste", function (e) {
                    e.preventDefault();
                });
            },
            _fBackEndInvocationError: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                var Mssg = oData.responseText.slice(72, 97);
                sap.m.MessageBox.error(Mssg, {
                    title: "Error",
                    actions: [sap.m.MessageBox.Action.OK],
                    EmphasizedAction: sap.m.MessageBox.Action.OK,
                    onClose: function (oAction) {
                        if (oAction === "OK") {
                            that.onNavToHomePage();
                            oDialog1.destroy();
                        }
                    }
                });
            },

            // History Submit
            _onHistorySumbit: function (oEvt) {
                this._onClaimHistory();
            },

            _onVechicalTypeSelect: function (oEvt) {
                var oSelvtype = oEvt.getSource().mProperties.selectedKey;
                if (oSelvtype != "") {
                    this.getView().getModel("ViewModel").setProperty("/RegNoVal", '');
                    this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", '');
                    this.ovehflag = true;
                }

                this._onMonthYearSelect_Filter();
            },

            _onRegNoSelect: function (oEvent) {

                var oselRegNoValue = oEvent.getSource().mProperties.selectedKey;
                var sfueltype = oselRegNoValue.substring(1, 0);
                var sMessage;
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
                this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", '');
                // var RegNoValue = this.getView().getModel("ViewModel").getProperty("/RegNoVal")

                if (oselRegNoValue.length < 5 && oselRegNoValue.length !== 0) {
                    sMessage = "Please maintain Vehicle Registration number";
                    this._MessageBox(sMessage, bCompact);
                    this.getView().getModel("ViewModel").setProperty("/RegNoVal", "")
                    return;
                } else {
                    if (this._FuelBill) {
                        if (sfueltype == 'E') {
                            sMessage = "Please punch under 'E-VEHICLE' reimbursement";
                            this._MessageBox(sMessage, bCompact);
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'ELECTRIC');
                        } else if (sfueltype == 'D') {
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'DIESEL');
                        } else if (sfueltype == 'P') {
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'PETROL');
                        }
                    } else if (this._EVBill) {
                        if (sfueltype == 'D') {
                            sMessage = "Please punch under 'Fuel Bill' reimbursement";
                            this._MessageBox(sMessage, bCompact);
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'DIESEL');
                        } else if (sfueltype == 'P') {
                            sMessage = "Please punch under 'Fuel Bill' reimbursement";
                            this._MessageBox(sMessage, bCompact);
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'PETROL');
                        } else if (sfueltype == 'E') {
                            this.getView().getModel("ViewModel").setProperty("/FuelTypeVal", 'ELECTRIC');
                        }
                    }
                }
            },

            //Begin of addition of code for TR S4DK902408 - Refresh View/Model upon Re-Month_Year selection
            _onMonthYearSelect: function (oEvt) {

                this.getView().byId("idSubmit").setEnabled(true); //Added for TR S4DK914338
                this.getView().byId("idCancel").setEnabled(true); //Added for TR S4DK914338

                //probation validation change S4DK904987
                var sMonthYr = "";
                if (!oEvt) {
                    sMonthYr = this.getView().byId("bomMonthYear").getValue()
                } else {
                    sMonthYr = oEvt.getParameters().newValue;
                }

                //end
                //var  sMonthYr = oEvt.getParameters().newValue;    
                //commented probation validation change S4DK904987

                var sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    sClaimTypeSelected = this.getView().byId("bomClaimType").getSelectedKey();

                //Create New - Self - TR S4DK902483
                if (sClaimTypeSelected === 'CreateNew' && sClaimforPersn === 'Self') {
                    this._onInitAppData();

                    if (this._FuelBill) {
                        this._onPetrolReimPressData();
                    } else if (this._newsPaperBill) {
                        this._onNewsPaperReimPressData();
                    } else if (this._MobileBill) {
                        this._onMobileBillReimPressData();
                    } else if (this._InternetBill) {
                        this._onInternetBillReimPressData();
                    } else if (this._HMEBill) {
                        this._onHMEPressData();
                    } else if (this._EVBill) {
                        this._onEVReimPressData();
                    } else if (this._RefBill) {
                        this._onRefPressData(); //Refreshment Schame
                    } else if (this._DisBill) {
                        this._onDisPressData(); //Disability Scheme
                    }

                    var ViewModel = this.getView().getModel("ViewModel");
                    ViewModel.setProperty("/MonthYearVal", sMonthYr);
                    sEmpID = '';
                    ViewModel.setProperty("/RefNoValue", sEmpID);
                }

                //Create New - Other - S4DK902483
                if (sClaimTypeSelected === 'CreateNew' && sClaimforPersn === 'Others') {
                    this._onInitAppData();

                    if (this._FuelBill) {
                        this._onPetrolReimPressData();
                    } else if (this._newsPaperBill) {
                        this._onNewsPaperReimPressData();
                    } else if (this._MobileBill) {
                        this._onMobileBillReimPressData();
                    } else if (this._InternetBill) {
                        this._onInternetBillReimPressData();
                    } else if (this._HMEBill) {
                        this._onHMEPressData();
                    } else if (this._EVBill) {
                        this._onEVReimPressData();
                    } else if (this._RefBill) {
                        this._onRefPressData(); //Refreshment
                    } else if (this._DisBill) {
                        this._onDisPressData(); //Disability Scheme
                    }

                    var ViewModel = this.getView().getModel("ViewModel");
                    ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Others');
                    this._onthisSegmentButtonPress();
                    ViewModel.setProperty("/MonthYearVal", sMonthYr);
                    ViewModel.setProperty("/RefNoValue", sEmpID);
                }
                this._onMonthYearSelect_Filter();
            },
            //End of addition of code for TR S4DK902408

            _onMonthYearSelect_Filter: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sOtherPerson, sVehTyp,
                    sPernr, sReqId, sReimType, sAddl1,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sSelecetedVehTyp = ViewModel.getProperty("/SelecetedVehTyp"),
                    sSelectedReimType = ViewModel.getProperty("/SelectedReimType"),
                    sMessage, minDate = ViewModel.getProperty("/minDateMonthYr"),
                    maxDate = ViewModel.getProperty("/maxDateMonthYr"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                // S4DK904224
                ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                //ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                var pLitre = this.getView().byId("idFuelTable").getModel("FuelTabModel").getProperty("/0/Litre");
                var pRate = this.getView().byId("idFuelTable").getModel("FuelTabModel").getProperty("/0/Rate");
                var pAmount = this.getView().byId("idFuelTable").getModel("FuelTabModel").getProperty("/0/Amount");
                if (pLitre != "" || pRate != "" || pAmount != "") {
                    this.getView().byId("idFuelTable").getModel("FuelTabModel").setProperty("/0/Litre", '');
                    this.getView().byId("idFuelTable").getModel("FuelTabModel").setProperty("/0/Rate", '');
                    this.getView().byId("idFuelTable").getModel("FuelTabModel").setProperty("/0/Amount", '');
                    ViewModel.setProperty("/FuelBillTotalAmt", '');

                } //end

                if (this._ReqId) {
                    if (this._ReqIdMnthYr !== sMonthYr) {
                        sMessage = "You cannot claim for other than previously claimed Month!";
                        this._MessageBoxReimType(sMessage, bCompact);
                        ViewModel.setProperty("/MonthYearVal", this._ReqIdMnthYr);
                        return;
                    }
                }
                if (Number(sMonthYr.split('-')[1]) === minDate.getFullYear()) {
                    if (Number(sMonthYr.split('-')[0]) < (minDate.getMonth() + 1)) {
                        sMessage = "You cannot claim for this month!";
                        this._MessageBoxReimType(sMessage, bCompact);
                        ViewModel.setProperty("/MonthYearVal", '');
                        return;
                    }
                } else if (Number(sMonthYr.split('-')[1]) < minDate.getFullYear()) {
                    sMessage = "You cannot claim for this month!";
                    this._MessageBoxReimType(sMessage, bCompact);
                    ViewModel.setProperty("/MonthYearVal", '');
                    return;
                }

                if (Number(sMonthYr.split('-')[1]) === maxDate.getFullYear()) {
                    if (Number(sMonthYr.split('-')[0]) > (maxDate.getMonth() + 1)) {
                        sMessage = "You cannot claim for this month!";
                        this._MessageBoxReimType(sMessage, bCompact);
                        ViewModel.setProperty("/MonthYearVal", '');
                        return;
                    }
                } else if (Number(sMonthYr.split('-')[1]) > maxDate.getFullYear()) {
                    sMessage = "You cannot claim for this month!";
                    this._MessageBoxReimType(sMessage, bCompact);
                    ViewModel.setProperty("/MonthYearVal", '');
                    return;
                }

                if (sClaimforPersn === 'Self') {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    sPernr = fnGetuser.substring(2, 7);

                sPernr = '20150'; // '99999999'21399'16415' '23918' '19244' '30125' '13043' '17173' '22833' '23754' '25265' '15353' '21920' '16436' '30840';
                    // sPernr = '16848';
                    // sPernr = '30125';
                    // sPernr = '25801';
                    // sPernr = '25646';
                    // sPernr = '32990';
                    // sPernr = '21906';
                    // sPernr = '22931';
                    // sPernr = '33343';
                    // sPernr = '20150';
                    sReqId = '1';
                } else {
                    sOtherPerson = ViewModel.getProperty("/RefNoValue");
                    if (sOtherPerson) {
                        sPernr = sOtherPerson;
                        sReqId = '1';
                    } else {
                        ViewModel.setProperty("/MonthYearVal", '');
                        sMessage = "Please enter the Employe ID!";
                        this._MessageBoxReimType(sMessage, bCompact);
                        return;
                    }
                }

                if (this._FuelBill) {
                    sReimType = 'Fuel';
                    sReimType1 = 'Fuel';
                } else if (this._newsPaperBill) {
                    sReimType = 'NewsPaper';
                } else if (this._MobileBill) {
                    sReimType = 'Mobile'
                } else if (this._InternetBill) {
                    sReimType = 'High Speed Internet'
                } else if (this._HMEBill) {
                    sReimType = 'House Maintenance Expense'
                } else if (this._EVBill) {
                    sReimType = 'E-VEHICLE';
                } else if (this._RefBill) {
                    sReimType = 'Refreshment'; //Refreshment
                } else if (this._DisBill) {
                    sReimType = 'Disability'; //Disability
                }

                if (sSelecetedVehTyp === 'bom2Wheeler') {
                    sVehTyp = '13';
                } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                    sVehTyp = '12';
                }

                if (sSelectedReimType == 'bomReimb') {
                    sAddl1 = 'R';
                } else if (sSelectedReimType === 'bomDeclare') {
                    sAddl1 = 'D';
                }

                //Begin of commenting for TR S4DK901963 - commented as not using this read call to get Level0 to Level4 flag
                //Begin of addition of code for TR S4DK901746
                //Fuel case - only for Level 0 to 4
                // if (this._FuelBill) {
                //     this.getView().setBusy(true);
                //     this.getModel().read("/FuelReimSet(Pernr='" + sPernr + "',Reqid='" + sReqId + "',VehTyp='" + sVehTyp + "',Mthyrs='" + sMonthYr + "',Reimtypd='" + sReimType + "')", {
                //         // filters: aFilters,
                //         success: this._onFuelLevel0to1ReadSuccess.bind(this),
                //         console: this._onbomHeaderReadFail.bind(this)
                //     });
                // }

                //End of addition of code for TR S4DK901746
                //End of commenting for TR S4DK901963

                if (sMonthYr) {
                    if (this.ovehflag == true) {
                        this._onbomVehRead(sPernr, sVehTyp);
                    }
                    this._onbomHeaderRead(sPernr, sReqId, sReimType, sMonthYr, sVehTyp, sAddl1);
                } else {
                    var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
                    MessageBox.warning(
                        "Please select Month-Year!", {
                            styleClass: bCompact ? "sapUiSizeCompact" : ""
                        }
                    );
                }
            },

            //added for TR S4DK902483 - upon change of Other Pernr - Refreshing all the models/views
            onActionEmpID: function (oEvt) {
                sEmpID = oEvt.getParameters().newValue;
                // sEmpID = snewEmpID;
                var sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    sClaimTypeSelected = this.getView().byId("bomClaimType").getSelectedKey();

                //Others - Create Request
                if (sClaimforPersn === 'Others' && sClaimTypeSelected === 'CreateNew') {
                    this._onInitAppData();

                    if (this._FuelBill) {
                        this._onPetrolReimPressData();
                    } else if (this._newsPaperBill) {
                        this._onNewsPaperReimPressData();
                    } else if (this._MobileBill) {
                        this._onMobileBillReimPressData();
                    } else if (this._InternetBill) {
                        this._onInternetBillReimPressData();
                    } else if (this._HMEBill) {
                        this._onHMEPressData();
                    } else if (this._EVBill) {
                        this._onEVReimPressData();
                    } else if (this._RefBill) {
                        this._onRefPressData(); //Refreshment
                    } else if (this._DisBill) {
                        this._onDisPressData(); // Disability Scheme
                    }

                    var ViewModel = this.getView().getModel("ViewModel");
                    ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Others');
                    ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                    this._onthisSegmentButtonPress();
                    ViewModel.setProperty("/MonthYearVal", '');
                    ViewModel.setProperty("/SelectedReimType", '');
                    ViewModel.setProperty("/RefNoValue", sEmpID);
                }

                //Others - Claim History
                if (sClaimforPersn === 'Others' && sClaimTypeSelected === 'History') {
                    this._onInitAppData();

                    if (this._FuelBill) {
                        this._onPetrolReimPressData();
                    } else if (this._newsPaperBill) {
                        this._onNewsPaperReimPressData();
                    } else if (this._MobileBill) {
                        this._onMobileBillReimPressData();
                    } else if (this._InternetBill) {
                        this._onInternetBillReimPressData();
                    } else if (this._HMEBill) {
                        this._onHMEPressData();
                    } else if (this._EVBill) {
                        this._onEVReimPressData();
                    } else if (this._RefBill) {
                        this._onRefPressData(); //Refreshment
                    } else if (this._DisBill) {
                        this._onDisPressData(); // Disability
                    }

                    var ViewModel = this.getView().getModel("ViewModel");
                    ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Others');
                    ViewModel.setProperty("/ClaimTypeSelected", 'History');
                    this._onthisSegmentButtonPress();
                    ViewModel.setProperty("/MonthYearVal", '');
                    ViewModel.setProperty("/SelectedReimType", '');
                    ViewModel.setProperty("/RefNoValue", sEmpID);
                }
            },

            _onReqIdSubmit: function (oEvt) {
                var aFilters = [],
                    ViewModel = this.getView().getModel("ViewModel"),
                    sReqId = ViewModel.getProperty("/ReqIdValue").trim();
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet( Pernr='99999999',Reqid='" + sReqId + "')", {
                    success: this._onReqIdSubmitSuccess.bind(this),
                    console: this._onReqIdSubmitFail.bind(this)
                });
            },

            _onReqIdSubmitSuccess: function (oData, Res) {
                debugger;
                // this.getView().setBusy(false);
                var Data = oData,
                    aFilters = [],
                    sReqId;
                var ViewModel = this.getView().getModel("ViewModel"),
                    aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData(),
                    object = {},
                    objects = {};
                // monthymotEligiblity = oData.results[0].Eliamt;
                ViewModel.setProperty("/Pfno", Data.Pfno);
                ViewModel.setProperty("/Name", Data.Name);
                ViewModel.setProperty("/Cadre", Data.Cadre);
                ViewModel.setProperty("/Branch", Data.Branch);
                ViewModel.setProperty("/Zone", Data.Zone);
                ViewModel.setProperty("/MonthYearVal", Data.Mthyrs);
                this._ReqIdMnthYr = Data.Mthyrs;
                ViewModel.setProperty("/ScaleValue", Data.Scalclaim);
                ViewModel.setProperty("/LeavesAvailVal", Data.LeavAvail);
                ViewModel.setProperty("/CadreType", Data.Addl4);
                ViewModel.setProperty("/NotApplicbleforMonth", Data.Addl2);
                ViewModel.setProperty("/ClaimType", Data.Addl1);
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                if (Data.Addl1 === 'R') {
                    ViewModel.setProperty("/SelectedReimType", 'bomReimb');
                } else {
                    ViewModel.setProperty("/SelectedReimType", 'bomDeclare');
                }

                if (Data.Reimtypd === 'Fuel') {
                    ViewModel.setProperty("/RegNoVal", Data.Regno);
                    // ViewModel.setProperty("/FuelTypeVal", Data.Fueltype);
                    ViewModel.setProperty("/ElgbleLitreVal", Data.EliLit)
                    ViewModel.setProperty("/ElgbleLitreValDeclare", Data.Mis4);
                    ViewModel.setProperty("/ElgbleLitreValAGMDeclare", Data.Mis3);
                    ViewModel.setProperty("/VehPersonalUse", Data.Mis1);
                    ViewModel.setProperty("/MobileRechAmt", Data.Mis2);
                    ViewModel.setProperty("/WashingAllwnceLmt", Data.Mis6);
                    ViewModel.setProperty("/DgmFlag", Data.Mis7);
                    ViewModel.setProperty("/RepMaint", Data.Repmaint);
                    ViewModel.setProperty("/LeavesAvailVal", Data.LeavAvail)
                    // ViewModel.setProperty("/FinalEligbly", Data.Addl5);
                    ViewModel.setProperty("/FinalEligbly", Data.EliLit);
                    ViewModel.setProperty("/LDMRoleval", Data.Ldmrole);
                    ViewModel.setProperty("/DriverNameval", Data.Drivename);
                    ViewModel.setProperty("/DriverStrtDateval", Data.Driverdate);
                    ViewModel.setProperty("/DriverCategoryval", Data.Drivtxt);
                    ViewModel.setProperty("/vehpurscmeval", Data.Scheme);
                    ViewModel.setProperty("/FuelBillTotalAmt", Data.Amtclaim);
                    ViewModel.setProperty("/FuleExpenseIncuredval", Data.Expincured);
                    if (Data.VehTyp === '12') {
                        ViewModel.setProperty("/SelecetedVehTyp", 'bom4Wheeler');
                    } else if (Data.VehTyp === '13') {
                        ViewModel.setProperty("/SelecetedVehTyp", 'bom2Wheeler');
                    }
                    if (Data.Addl4 === 'Level2' || Data.Addl4 === 'Level99') {
                        object = Object.assign({}, aDeclarData);
                        objects = Object.assign({}, object.Declare);
                        ViewModel.setProperty("/Outmaj1", Data.Outmaj1);
                        ViewModel.setProperty("/Outmaj2", Data.Outmaj2);
                        ViewModel.setProperty("/Outmaj3", Data.Outmaj3);
                        ViewModel.setProperty("/Maxhrs", Data.Maxhrs);
                        ViewModel.setProperty("/Minhrs", Data.Minhrs);
                        ViewModel.setProperty("/Hltinsur", Data.Hltinsur);
                        ViewModel.setProperty("/Lifeinsur", Data.Lifeinsur);
                        ViewModel.setProperty("/Uniform", Data.Uniform);
                        ViewModel.setProperty("/Fevbonus", Data.Fevbonus);
                        ViewModel.setProperty("/Maxpric", Data.Maxpric);
                        ViewModel.setProperty("/Drisalary", Data.Drisalary.trim());
                        ViewModel.setProperty("/Drivtot", Data.Drivtot);
                        objects[0].declaration = Data.Meterbegmonth;
                        objects[1].declaration = Data.Meterend;
                        objects[2].declaration = Data.Tottunveh;
                        objects[3].declaration = Data.Totusaveh;
                        objects[4].declaration = Data.Amtpdperpur;
                        objects[5].declaration = Data.Drisalary.trim();
                        objects[6].declaration = Data.Washallo;
                        objects[7].declaration = Data.Mobilerec;
                        objects[8].declaration = Data.Outduties1;
                        objects[9].declaration = Data.Outduties2;
                        objects[10].declaration = Data.Outduties3;
                        objects[11].declaration = Data.Outduties4;
                        objects[12].declaration = Data.Addwkhrs;
                        objects[13].declaration = Data.Addpayaddwork;
                        objects[14].declaration = Data.Addsunholi1;
                        objects[15].declaration = Data.Addsunholi2;
                        objects[16].declaration = Data.Addsunholi3;
                        objects[17].declaration = Data.Healthinsu;
                        objects[18].declaration = Data.Accidinsu;
                        objects[19].declaration = Data.Lifeinsu;
                        objects[20].declaration = Data.Uniformpur;
                        objects[21].declaration = Data.Uniformexp;
                        objects[22].declaration = Data.Tollchar;
                        objects[23].declaration = Data.Festbonus;
                        objects[24].declaration = Data.Festbonusdate;
                        objects[25].declaration = Data.Repmaint;
                        objects[26].declaration = Data.Drivtot;
                        objects[27].declaration = Data.Mis8;

                        var oModel = new JSONModel();
                        oModel.setData(aDeclarData);
                        this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                    }
                    ViewModel.setProperty("/Probation", '');
                    this._onDaysforCalculation();
                } else if (Data.Reimtypd === 'NewsPaper') {
                    ViewModel.setProperty("/NewsTotalAmt", Data.Tot);
                    ViewModel.setProperty("/NewsSalesProceed", Data.Newspapersale);
                    ViewModel.setProperty("/NetAmountNewaPpr", Data.Amtclaim);

                    //ViewModel.setProperty("/MobileEligibilityAmt", Data.Maxpric);
                } else if (Data.Reimtypd === 'Mobile') {
                    ViewModel.setProperty("/MobileNo", Data.Mobileno);
                    ViewModel.setProperty("/MobilePorted", Data.Mobileport);
                    ViewModel.setProperty("/MobileBillTotalAmt", Data.Amtclaim);
                }

                ViewModel.setProperty("/ReimType", Data.Reimtypd);
                sReqId = ViewModel.getProperty("/ReqIdValue");
                aFilters.push(new Filter("Reqid",
                    FilterOperator.EQ,
                    sReqId
                ))
                this.getModel().read("/ReimitemSet", {
                    filters: aFilters,
                    // urlParameters: {
                    //     "$expand": "ReimitemSet"
                    // },
                    success: this._onReqIdSubmitItemSuccess.bind(this),
                    console: this._onReqIdSubmitItemFail.bind(this)
                });
            },

            _onReqIdSubmitFail: function (oErr) {
                debugger;
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText;
                this.getView().setBusy(false);
                this._MessageBox(sMessage, bCompact);
            },

            _onReqIdSubmitItemSuccess: function (oData) {
                this._onDataBindforRiemItems(oData)
                var sReq = 'R';
                this._Screens(sReq);
                this.getView().setBusy(false);
            },
            _onReqIdSubmitItemFail: function (oErr) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText;
                this.getView().setBusy(false);
                this._MessageBox(sMessage, bCompact);
            },

            _onDataBindforRiemItems: function (oData) {
                var arrData = [],
                    arrDataItems = oData.results,
                    ind, Newspaper = [],
                    oModel = new JSONModel(),
                    ViewModel = this.getView().getModel("ViewModel"),
                    CadreType = ViewModel.getProperty("/CadreType"),
                    sReimbasis = ViewModel.getProperty("/SelectedReimType"),
                    object = {},
                    sReimType = ViewModel.getProperty("/ReimType");

                if (sReimType === 'Fuel') {
                    this._FuelBill = true;
                    this._newsPaperBill = false;
                    this._MobileBill = false;
                } else if (sReimType === 'NewsPaper') {
                    this._FuelBill = false;
                    this._newsPaperBill = true;
                    this._MobileBill = false;
                } else if (sReimType === 'Mobile') {
                    this._FuelBill = false;
                    this._newsPaperBill = false;
                    this._MobileBill = true;
                } else if (sReimType === 'Disability') { // Disability
                    this._FuelBill = true;
                    this._newsPaperBill = false;
                    this._MobileBill = true;
                }
                if (this._FuelBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        if ((CadreType !== 'Level95' && CadreType !== 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && sReimbasis !== 'bomDeclare')) {
                            object.Billdate = arrDataItems[ind].Billdate;
                        }
                        object.Litre = arrDataItems[ind].Litre;
                        object.Rate = arrDataItems[ind].Rate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    if ((CadreType !== 'Level95' && CadreType !== 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && sReimbasis !== 'bomDeclare')) {
                        this.getView().byId("idFuelTable").setModel(oModel, 'FuelTabModel');
                    } else {
                        this.getView().byId("idAGMTable").setModel(oModel, 'AGMTabModel');
                    }
                } else if (this._newsPaperBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        this.getView().byId("idNewsPaperTable").getItems()[ind].getCells()[0].setValue(arrDataItems[ind].Billno);
                        this.getView().byId("idNewsPaperTable").getItems()[ind].getCells()[1].setValue(arrDataItems[ind].Billdate);
                        this.getView().byId("idNewsPaperTable").getItems()[ind].getCells()[2].setSelectedKey(arrDataItems[ind].Newspaper);
                        this.getView().byId("idNewsPaperTable").getItems()[ind].getCells()[3].setValue(arrDataItems[ind].Amount);
                    }

                } else if (this._MobileBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        object.Billdate = arrDataItems[ind].Billdate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                } else if (this._InternetBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        object.Billdate = arrDataItems[ind].Billdate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                } else if (this._HMEBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        object.Billdate = arrDataItems[ind].Billdate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');

                } else if (this._RefBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        object.Billdate = arrDataItems[ind].Billdate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');

                } else if (this._DisBill) {
                    for (ind = 0; ind < arrDataItems.length; ind++) {
                        object.Billno = arrDataItems[ind].Billno;
                        object.Billdate = arrDataItems[ind].Billdate;
                        object.Amount = arrDataItems[ind].Amount;
                        arrData.push(object);
                        object = {};
                    }
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                }
            },

            _MessageBoxReimType: function (pMessage, bCompact) {
                var ViewModel = this.getView().getModel("ViewModel");
                MessageBox.warning(
                    pMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : "",
                        onClose: function (oAction) {
                            ViewModel.setProperty("/SelectedReimType", '');
                        }
                    }
                );
            },

            _onCliamTypeSelect: function (oEvent) {
                var sReq = '';
                // this._onMonthYearSelect_Filter();
                this._Screens(sReq);
            },

            _Screens: function (pReq) {
                debugger;
                var sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    ViewModel = this.getView().getModel("ViewModel"),
                    sReim, aSelectedKey, sMessage, sReimType,
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    CadreType = ViewModel.getProperty("/CadreType"),
                    sProbation = ViewModel.getProperty("/Probation"),
                    sDgmFlag = ViewModel.getProperty("/DgmFlag");
                if (CadreType) {
                    if (pReq) {
                        sReim = ViewModel.getProperty("/ClaimType");
                        this._ReqId = true;
                        sReimType = ViewModel.getProperty("/ReimType");
                        if (sReim === 'R') {
                            aSelectedKey = 'bomReimb';
                        } else {
                            aSelectedKey = 'bomDeclare';
                        }
                        if (sReimType === 'Fuel') {
                            this._FuelBill = true;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Emphasized');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'NewsPaper') {
                            this._FuelBill = false;
                            this._newsPaperBill = true;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Emphasized');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'Mobile') {
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = true;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Emphasized');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'Internet') {
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = true;
                            this._HMEBill = false;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Emphasized');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'HME') {
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = true;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Emphasized');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'Ref') {
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._RefBill = true;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Emphasized');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'E-VEHICLE') {
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._EVBill = true;
                            this._RefBill = false;
                            this._DisBill = false;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Emphasized');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Transparent');

                        } else if (sReimType === 'Disability') { // Disability
                            this._FuelBill = false;
                            this._newsPaperBill = false;
                            this._MobileBill = false;
                            this._InternetBill = false;
                            this._HMEBill = false;
                            this._RefBill = false;
                            this._DisBill = true;
                            ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                            ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                            ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                            ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                            ViewModel.setProperty("/HMEButnType", 'Transparent');
                            ViewModel.setProperty("/EVehButnType", 'Transparent');
                            ViewModel.setProperty("/ERefButnType", 'Transparent');
                            ViewModel.setProperty("/DisButnType", 'Emphasized');
                        }
                    } else {
                        this._ReqId = false;
                        aSelectedKey = ViewModel.getProperty("/SelectedReimType");
                    }
                    this._clearDatafieldsFuelSwitch(aSelectedKey, pReq);
                    ViewModel.setProperty("/SubmitBtnVisible", true);
                    ViewModel.setProperty("/CancelBtn", true);

                    //Begin of addition of code for TR S4DK901746
                    ViewModel.setProperty("/FuelLevel0to4Visible", false);
                    ViewModel.setProperty("/RupeesFuelLevel0to4Visible", false);
                    ViewModel.setProperty("/AmountFuelLevel0to4Visible", false);
                    ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                    //end of addition of code for TR S4DK901746

                    //Begin of addition of code for TR S4DK901963
                    ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                    ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                    ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                    //End of addition of code for TR S4DK901963

                    if (this._FuelBill) {
                        debugger;
                        this._onDaysforCalculation();
                        //commenting of code for TR S4DK901746
                        // if (CadreType === 'Level1' && aSelectedKey === 'bomReimb') {
                        //     if (!sProbation) {
                        //         this._onClaimTypeCadre0to4Reimb();
                        //     } else {
                        //         sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                        //         this._MessageBox(sMessage, bCompact);
                        //     }
                        // } else if (CadreType === 'Level1' && aSelectedKey === 'bomDeclare') {
                        //     this._onClaimTypeCadre0to4Declar();
                        //commenting of code for TR S4DK901746

                        //Begin of addition of code for TR S4DK901746
                        //Allowing Level 1 to 4 ('Level1') and Level 0 ('Level98') for Fuel submission
                        if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onClaimTypeCadre0to4Reimb();
                            } else {
                                // sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                                // this._MessageBox(sMessage, bCompact);

                                //probation validation change S4DK904987
                                sMessage = "You are not eligible for Monthly Fuel Expenses please take Monthly Monetory Limits";
                                this._MessageBox(sMessage, bCompact);
                                //  ViewModel.setProperty("/TypeOfClaim", false); //added for TR S4DK901746
                                // ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", true); //added for TR S4DK901746
                                this._onMonthYearSelect();
                                //end S4DK904987

                                // this._onClaimTypeCadre0to4Declar();
                            }
                        } else if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomDeclare') {
                            this._onClaimTypeCadre0to4Declar();
                            //End of addition of code for TR S4DK901746
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onClaimTypeCadreExecReimb();
                            } else {
                                sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                                this._MessageBox(sMessage, bCompact);
                            }
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && sDgmFlag === 'DGM' && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        }
                        //S4DK905015 support issue for adding dgmflag != ZM
                        else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM' && sDgmFlag != "ZM") && aSelectedKey === 'bomDeclare') {
                            sMessage = "Cannot Claim Declaration Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM') && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        }
                        //end
                        else if (CadreType === 'Level97' && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onAgmORDgmOwningVehReim();
                            } else {
                                sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                                this._MessageBox(sMessage, bCompact);
                            }
                        } else if ((CadreType === 'Level97' || CadreType === 'Level95') && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        } else if (CadreType === 'Level95' && aSelectedKey === 'bomReimb') {
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        }

                        // this._onDaysforCalculation();
                    }
                    // else if (this._DisBill) { // Disability
                    //     this._onDaysforCalculation();

                    //     if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomReimb') {
                    //         if (!sProbation) {
                    //             this._onClaimTypeCadre0to4Reimb();
                    //         } else {
                    //             sMessage = "You are not eligible for Expenses";
                    //             this._onMonthYearSelect();
                    //         }
                    //     } else if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomDeclare') {
                    //         this._onClaimTypeCadre0to4Declar();
                    //     } else if ((CadreType === 'Level2' || CadreType === 'Level99') && aSelectedKey === 'bomReimb') {
                    //         if (!sProbation) {
                    //             this._onClaimTypeCadreExecReimb();
                    //         } else {
                    //             sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                    //             this._MessageBox(sMessage, bCompact);
                    //         }
                    //     } else if ((CadreType === 'Level2' || CadreType === 'Level99') && sDgmFlag === 'DGM' && aSelectedKey === 'bomDeclare') {
                    //         this._onAgmORDgmOwningVehDeclar();
                    //     }
                    //     else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM' && sDgmFlag != "ZM") && aSelectedKey === 'bomDeclare') {
                    //         sMessage = "Cannot Claim Declaration Basis!";
                    //         this._MessageBox(sMessage, bCompact);
                    //     }
                    //     else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM') && aSelectedKey === 'bomDeclare') {
                    //         this._onAgmORDgmOwningVehDeclar();
                    //     }
                    //     //end
                    //     else if (CadreType === 'Level97' && aSelectedKey === 'bomReimb') {
                    //         if (!sProbation) {
                    //             this._onAgmORDgmOwningVehReim();
                    //         } else {
                    //             sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                    //             this._MessageBox(sMessage, bCompact);
                    //         }
                    //     } else if ((CadreType === 'Level97' || CadreType === 'Level95') && aSelectedKey === 'bomDeclare') {
                    //         this._onAgmORDgmOwningVehDeclar();
                    //     } else if (CadreType === 'Level95' && aSelectedKey === 'bomReimb') {
                    //         sMessage = "Cannot Claim Reimbursement Basis!";
                    //         this._MessageBox(sMessage, bCompact);
                    //     }
                    // }
                    else if (this._newsPaperBill) {
                        if (CadreType === 'Level98' && aSelectedKey === 'bomReimb') {
                            this._onClaimTypeCadre1to4NewsPaperReimb();
                        } else if (aSelectedKey === 'bomReimb') {
                            this._onClaimTypeCadre1to4NewsPaperReimb();
                        } else {
                            sMessage = "Cannot Claim Declaration Basis!";
                            this._MessageBox(sMessage, bCompact);

                        }
                    } else if (this._MobileBill) {
                        if (aSelectedKey === 'bomReimb') {
                            // this._onClaimTypeCadre1to4MobileBillReimb(); //commented for TR S4DK901834
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else {
                            // sMessage = "Cannot Claim Declaration Basis!"; //commented for TR S4DK901834
                            // this._MessageBox(sMessage, bCompact); //commented for TR S4DK901834
                            this._onClaimTypeCadre1to4MobileBillReimb(); //added for TR S4DK901834 - single 'Declaration' screen for all levels
                        }
                    } else if (this._InternetBill) {
                        if (aSelectedKey === 'bomReimb') {
                            // this._onClaimTypeCadre1to4MobileBillReimb(); //commented for TR S4DK901834
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else {
                            // sMessage = "Cannot Claim Declaration Basis!"; //commented for TR S4DK901834
                            // this._MessageBox(sMessage, bCompact); //commented for TR S4DK901834
                            this._onClaimTypeCadre1to4InternetBillReimb(); //added for TR S4DK901834 - single 'Declaration' screen for all levels
                        }
                    } else if (this._HMEBill) {
                        if (aSelectedKey === 'bomReimb') {
                            // this._onClaimTypeCadre1to4MobileBillReimb(); //commented for TR S4DK901834
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else {
                            // sMessage = "Cannot Claim Declaration Basis!"; //commented for TR S4DK901834
                            // this._MessageBox(sMessage, bCompact); //commented for TR S4DK901834
                            this._onClaimTypeCadre1to4HMEBillReimb(); //added for TR S4DK901834 - single 'Declaration' screen for all levels
                        }
                    } else if (this._RefBill) {
                        if (aSelectedKey === 'bomReimb') {
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else {
                            this._onClaimTypeCadre1to4RefBillReimb();
                        }
                    } else if (this._DisBill) {
                        if (aSelectedKey === 'bomReimb') {
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else {
                            this._onClaimTypeCadre1to4DisBillReimb();
                        }
                    } else if (this._EVBill) {
                        this._onDaysforCalculation();
                        if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onClaimTypeCadre0to4ReimbEV();
                            } else {
                                sMessage = "You are not eligible for Monthly Fuel Expenses please take Monthly Monetory Limits";
                                this._MessageBox(sMessage, bCompact);
                                this._onMonthYearSelect();
                            }
                        } else if ((CadreType === 'Level1' || CadreType === 'Level98') && aSelectedKey === 'bomDeclare') {
                            this._onClaimTypeCadre0to4DeclarEV();

                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onClaimTypeCadreExecReimb();
                            } else {
                                sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                                this._MessageBox(sMessage, bCompact);
                            }
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && sDgmFlag === 'DGM' && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM' && sDgmFlag != "ZM") && aSelectedKey === 'bomDeclare') {
                            sMessage = "Cannot Claim Declaration Basis!";
                            this._MessageBox(sMessage, bCompact);
                        } else if ((CadreType === 'Level2' || CadreType === 'Level99') && (sDgmFlag !== 'DGM') && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        } else if (CadreType === 'Level97' && aSelectedKey === 'bomReimb') {
                            if (!sProbation) {
                                this._onAgmORDgmOwningVehReim();
                            } else {
                                sMessage = "Cannot Claim Reimbursement Basis, Since User is on Probation!";
                                this._MessageBox(sMessage, bCompact);
                            }
                        } else if ((CadreType === 'Level97' || CadreType === 'Level95') && aSelectedKey === 'bomDeclare') {
                            this._onAgmORDgmOwningVehDeclar();
                        } else if (CadreType === 'Level95' && aSelectedKey === 'bomReimb') {
                            sMessage = "Cannot Claim Reimbursement Basis!";
                            this._MessageBox(sMessage, bCompact);
                        }


                    }

                } else {
                    sMessage = "Cadre type not maintained for the user!";
                    this._MessageBox(sMessage, bCompact);

                }
            },
            _onRaiseClaimForPress: function (oEvent) {
                var aSelectedClaimforPers = oEvent.getSource().getSelectedKey();
                this._onthisSegmentButtonPress();

            },

            _onCreateNewClaimORrefPres: function (oEvent) {
                var aSelectedKey = oEvent.getSource().getSelectedKey();
                this._onthisSegmentButtonPress();
            },

            _onDaysforCalculation: function (oEvt) {
                debugger;
                var ViewModel = this.getView().getModel("ViewModel"),
                    sMonth = ViewModel.getProperty("/MonthYearVal").slice(0, 2),
                    sLeavesAvail = ViewModel.getProperty("/LeavesAvailVal"),
                    sYear = ViewModel.getProperty("/MonthYearVal").slice(3, 7),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage;
                switch (sMonth) {
                    case '01':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '02':
                        // ViewModel.setProperty("/DaysCalcVal", '28');
                        if (Number(sYear) % 4 !== 0 && sMonth == "02") {
                            if (sLeavesAvail && Number(sLeavesAvail) > 28) {
                                sMessage = "Leaves cannot be more than 31 days!";
                                this._MessageBox(sMessage, bCompact);
                                ViewModel.setProperty("/LeavesAvailVal", '');
                                ViewModel.setProperty("/FinalEligbly", '');
                                ViewModel.setProperty("/DaysCalcVal", '28');
                            } else {
                                ViewModel.setProperty("/DaysCalcVal", (28 - Number(sLeavesAvail)).toString());
                            }
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (29 - Number(sLeavesAvail)).toString());
                        }

                        break;
                    case '03':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '04':
                        // ViewModel.setProperty("/DaysCalcVal", '30');
                        if (sLeavesAvail && Number(sLeavesAvail) > 30) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '30');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (30 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '05':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '06':
                        // ViewModel.setProperty("/DaysCalcVal", '30');
                        if (sLeavesAvail && Number(sLeavesAvail) > 30) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '30');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (30 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '07':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '08':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '09':
                        // ViewModel.setProperty("/DaysCalcVal", '30');
                        if (sLeavesAvail && Number(sLeavesAvail) > 30) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '30');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (30 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '10':
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    case '11':
                        // ViewModel.setProperty("/DaysCalcVal", '30');
                        if (sLeavesAvail && Number(sLeavesAvail) > 30) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (30 - Number(sLeavesAvail)).toString());
                        }
                        break;
                    default:
                        // ViewModel.setProperty("/DaysCalcVal", '31');
                        if (sLeavesAvail && Number(sLeavesAvail) > 31) {
                            sMessage = "Leaves cannot be more than 31 days!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/LeavesAvailVal", '');
                            ViewModel.setProperty("/FinalEligbly", '');
                            ViewModel.setProperty("/DaysCalcVal", '31');
                        } else {
                            ViewModel.setProperty("/DaysCalcVal", (31 - Number(sLeavesAvail)).toString());
                        }
                        break;
                }
            },
            _onthisSegmentButtonPress: function () {

                var ViewModel = this.getView().getModel("ViewModel"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    sClaiMType = this.getView().byId("bomClaimType").getSelectedKey();
                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/DeclareCheckbx", false);
                this._ReqId = false;
                ViewModel.setProperty("/ReqIdValue", '');
                if (sClaimforPersn === 'Self' && sClaiMType === 'CreateNew') {
                    ViewModel.setProperty("/RefNo", false);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/SubmitBtnVisible", true);
                    ViewModel.setProperty("/CancelBtn", true);

                    ViewModel.setProperty("/MonthYearVal", ''); //TR S4DK902483
                } else if (sClaimforPersn === 'Self' && sClaiMType === 'History') {
                    this._onClaimHistory();
                    ViewModel.setProperty("/RefNo", false);
                    ViewModel.setProperty("/MonthYearVisible", false);
                    ViewModel.setProperty("/SubmitBtnVisible", false);
                    ViewModel.setProperty("/CancelBtn", false);
                } else if (sClaimforPersn === 'Others' && sClaiMType === 'CreateNew') {
                    ViewModel.setProperty("/RefNo", true);
                    ViewModel.setProperty("/RefNoothersHistorySelected", false);
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/MonthYearVal", '');

                    ViewModel.setProperty("/SubmitBtnVisible", true);
                    ViewModel.setProperty("/CancelBtn", true);
                } else if (sClaimforPersn === 'Others' && sClaiMType === 'History') {
                    ViewModel.setProperty("/RefNo", true);
                    ViewModel.setProperty("/RefNoothersHistorySelected", true);
                    ViewModel.setProperty("/TypeOfClaim", false);
                    ViewModel.setProperty("/MonthYearVisible", false);
                    ViewModel.setProperty("/SubmitBtnVisible", false);
                    ViewModel.setProperty("/CancelBtn", false);
                }

            },

            _onbomVehRead: function (pPernr, pVehTyp) {
                var aFiltersVeh = [];


                aFiltersVeh.push(new Filter("PERNR",
                    FilterOperator.EQ,
                    pPernr
                ))

                aFiltersVeh.push(new Filter("VEHICLETYPE",
                    FilterOperator.EQ,
                    pVehTyp
                ))

                this.getView().setBusy(true);
                this.getModel().read("/VehiclesSet", {
                    filters: aFiltersVeh,
                    success: this._onbomVehReadSuccess.bind(this),
                    console: this._onbomVehReadFail.bind(this)
                });

            },

            _onbomHeaderRead: function (pPernr, pReqId, pReimType, pMonthYr, pVehTyp, pAddl1) {
                var aFilters = [];
                aFilters.push(new Filter("Mthyrs",
                    FilterOperator.EQ,
                    pMonthYr
                ))
                aFilters.push(new Filter("Reimtypd",
                    FilterOperator.EQ,
                    pReimType
                ))

                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    pPernr
                ))
                aFilters.push(new Filter("Reqid",
                    FilterOperator.EQ,
                    pReqId
                ))
                aFilters.push(new Filter("VehTyp",
                    FilterOperator.EQ,
                    pVehTyp
                ))
                aFilters.push(new Filter("Addl1",
                    FilterOperator.EQ,
                    pAddl1
                ))
                this.getView().setBusy(true);
                this.getModel().read("/ReimHeadSet", {
                    filters: aFilters,
                    success: this._onbomHeaderReadSuccess.bind(this),
                    error: this._onbomHeaderReadFail.bind(this)
                });
            },

            //Begin of changes for TR S4DK901746
            _onFuelLevel0to1ReadSuccess: function (oData, oRes) {
                this.getView().setBusy(false);
                var ViewModel = this.getView().getModel("ViewModel");
                ViewModel.setProperty("/FuelLevel0to4", oRes.headers.fuelflag);

                //setting FuelLevel0to4 as 'X' - when user belongs to Level 0 to 4
                // if (oRes.headers.fuelflag == "X") {
                //     ViewModel.setProperty("/SubmitBtnVisible", false);
                //     ViewModel.setProperty("/FuelLevel0to4Visible", true);
                // }
            },
            //End of changes for TR S4DK901746

            _onbomVehReadSuccess: function (oData, oRes) {
                this.getView().setBusy(false);
                var sRegNoDetails;
                sRegNoDetails = new JSONModel([]);
                this.getView().setModel(sRegNoDetails, "sRegNoDetails");
                this.getView().getModel("sRegNoDetails").setData(oData.results);
            },

            _onbomHeaderReadSuccess: function (oData, oRes) {
                debugger;
                this.getView().setBusy(false);
                var Data = oData.results[0],
                    ViewModel = this.getView().getModel("ViewModel"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    claimTypeItems = ViewModel.getProperty("/ClaimItems"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    sMessage;


                // Debug Logs
                console.log("===== Eligibility Analysis =====");
                console.log("EliLit =", Data.EliLit);
                console.log("Drisalary =", Data.Drisalary);
                console.log("Drivtot =", Data.Drivtot);
                console.log("Repmaint =", Data.Repmaint);
                console.log("LeavAvail =", Data.LeavAvail);
                console.log("CadreType =", Data.Addl4);
                console.log("DgmFlag =", Data.Mis7);
                console.log("===============================");


                //commented for TR S4DK901746
                // if (this._FuelBill && Data.Addl4 == 'Level98') {
                //     sMessage = "You cannot Claim for Fuel!";
                //     this._MessageBox(sMessage, bCompact);
                //     return
                // }
                //commented for TR S4DK901746

                //Begin of addition of code for TR S4DK901824
                //Fuel submission allowed to Level 0 (Level98) only after Nov 2021
                if (this._FuelBill) {
                    if (Data.Addl4 == 'Level98') {
                        var sMonthYr = ViewModel.getProperty("/MonthYearVal");
                        if (Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                            sMessage = "You can Claim for Fuel from November 2021!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }

                    //Begin of addtion of code for TR S4DK901914 / S4DK901963
                    if (Data.Addl4 == 'Level1') {
                        var sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                            sSelectedReimType = ViewModel.getProperty("/SelectedReimType");
                        if (sSelectedReimType == "bomReimb" && Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                            // sMessage = "Under Development, Kindly try after 17.12.2021";
                            // this._MessageBox(sMessage, bCompact);
                            // return;
                            ViewModel.setProperty("/FuelLevel1JultoOctVisible", true);
                            ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", true);
                            ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                        } else {
                            ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                            ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                            ViewModel.setProperty("/Rate_FuelLevel0to4Visible", true);
                        }
                    }

                    if (sSelectedReimType == "bomDeclare") {
                        ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                        ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                        ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                    }
                    //End of addition of code for TR S4DK901914 / S4DK901963
                }
                //End of addition of code for TR S4DK901824

                //Begin of code changes for TR S4DK901522
                //check whether CBS is Up/Down
                if (oRes.headers.cbsstatus == "DOWN") {
                    var that = this;
                    sMessage = "CBS system is down, Kindly raise a request after some time!";
                    sap.m.MessageBox.error(sMessage, {
                        title: "Error",
                        actions: [MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                that.onNavToHomePage();
                            }
                        }
                    });
                    return;
                }
                //End of code changes for TR S4DK901522

                ViewModel.setProperty("/Pfno", Data.Pfno);
                ViewModel.setProperty("/Name", Data.Name);
                ViewModel.setProperty("/Cadre", Data.Cadre);
                ViewModel.setProperty("/Branch", Data.Branch);
                ViewModel.setProperty("/Zone", Data.Zone);
                ViewModel.setProperty("/ScaleValue", Data.Scalclaim);
                ViewModel.setProperty("/CadreType", Data.Addl4);
                ViewModel.setProperty("/NotApplicbleforMonth", Data.Addl2);

                if (sClaimforPersn === "Others" && Data.Addl2 == "P") {
                    sMessage = "You are not Eligible to Claim for this Month";
                    this._MessageBox(sMessage, bCompact);
                    this.getView().byId("bomMonthYear").setValue("");
                    return;
                }

                if (Data.Addl2 == "L") {
                    sMessage = "Kindly maintain attendance";
                    this._MessageBox(sMessage, bCompact);
                    this.getView().byId("bomMonthYear").setValue("");
                    return;
                }

                if (this._FuelBill) {

                    this.leaveDtls = Data.LeavAvail;

                    // if (Data.Fueltype == 'ELECTRIC') {
                    //     sMessage = "Please punch under 'E-VEHICLE' reimbursement";
                    //     this._MessageBox(sMessage, bCompact);
                    // }

                    ViewModel.setProperty("/RegNoVal", Data.Regno);
                    ViewModel.setProperty("/ElgbleLitreVal", Data.EliLit);
                    ViewModel.setProperty("/ElgbleLitreValDeclare", Data.Mis4);
                    ViewModel.setProperty("/ElgbleLitreValReim", Data.Mis3);
                    ViewModel.setProperty("/VehPersonalUse", Data.Mis1);
                    ViewModel.setProperty("/MobileRechAmt", Data.Mis2);
                    ViewModel.setProperty("/WashingAllwnceLmt", Data.Mis6);
                    ViewModel.setProperty("/DgmFlag", Data.Mis7);
                    ViewModel.setProperty("/RepMaint", Data.Repmaint);
                    ViewModel.setProperty("/LeavesAvailVal", Data.LeavAvail);
                    ViewModel.setProperty("/FinalEligbly", Data.EliLit);
                    ViewModel.setProperty("/LDMRoleval", Data.Ldmrole);
                    ViewModel.setProperty("/DriverNameval", Data.Drivename);
                    ViewModel.setProperty("/DriverStrtDateval", Data.Driverdate);
                    ViewModel.setProperty("/DriverCategoryval", Data.Drivtxt);
                    ViewModel.setProperty("/vehpurscmeval", Data.Scheme);
                    ViewModel.setProperty("/Outmaj1", Data.Outmaj1);
                    ViewModel.setProperty("/Outmaj2", Data.Outmaj2);
                    ViewModel.setProperty("/Outmaj3", Data.Outmaj3);
                    ViewModel.setProperty("/Maxhrs", Data.Maxhrs);
                    ViewModel.setProperty("/Minhrs", Data.Minhrs);
                    ViewModel.setProperty("/Hltinsur", Data.Hltinsur);
                    ViewModel.setProperty("/Lifeinsur", Data.Lifeinsur);
                    ViewModel.setProperty("/Uniform", Data.Uniform);
                    ViewModel.setProperty("/Fevbonus", Data.Fevbonus);
                    ViewModel.setProperty("/Maxpric", Data.Maxpric);
                    ViewModel.setProperty("/Drisalary", Data.Drisalary.trim());
                    ViewModel.setProperty("/Drivtot", Data.Drivtot);

                    ViewModel.setProperty("/AddWrkValue", Data.Mis9.trim());
                    ViewModel.setProperty("/AddWrkValueTot", Data.Mis10.trim());

                    MobileEligibity = Data.Maxpric;
                    // monthymotEligiblity = oData.results[0].Eliamt;


                    //Begin of addition of code for TR S4DK901522
                    if (Data.Addl4 == "Level1" || Data.Addl4 == "Level98") {
                        if (Data.LeavAvail == "") {
                            ViewModel.setProperty("/LeavesAvailVal", '0');
                        } else if (Data.LeavAvail != "") {
                            this._onDaysforCalculation();
                            this._onLeavesAvailChange();
                        }
                    }
                    //End of addition of code for TR S4DK901522

                    if (Data.Addl4 === 'Level2' || Data.Addl4 === 'Level99') {
                        var oModel = new JSONModel(),
                            object = {},
                            objects = {},
                            aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();
                        object = Object.assign({}, aDeclarData);
                        objects = Object.assign({}, object.Declare);
                        objects[5].declaration = Data.Drisalary.trim();
                        objects[25].declaration = Data.Repmaint.trim();

                        oModel.setData(aDeclarData);
                        this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                        if (Data.LeavAvail == "") {
                            ViewModel.setProperty("/LeavesAvailVal", '0');
                        } else if (Data.LeavAvail != "") {
                            this._onDaysforCalculation();
                            this._onLeavesAvailChange();
                        }
                    }

                    // S4DK907060
                    debugger;
                    var monthSelec = this.getView().byId("bomMonthYear").getValue();
                    var curDate = new Date(monthSelec.split("-")[0] + "-01-" + monthSelec.split("-")[1]);

                    if (ViewModel.getProperty("/SelectedReimType") == 'bomReimb') {
                        if (Data.Addl4 == "Level1" || Data.Addl4 == "Level2" || Data.Addl4 == "Level20" || Data.Addl4 == "Level97" ||
                            Data.Addl4 == "Level98") {
                            var oModel = new JSONModel(),
                                object = {},
                                objects = {},
                                aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();
                            object = Object.assign({}, aDeclarData);
                            objects = Object.assign({}, object.Declare);


                            if (Data.LifeInsDate) {
                                Data.LifeInsDate.setDate("01");
                                if (curDate.getMonth() == Data.LifeInsDate.getMonth()) {
                                    curDate.setTime(Data.LifeInsDate.getTime());
                                }

                                if (Data.Lifeinsur != "X") {
                                    var lifeinsDate = new Date(Data.LifeInsDate);
                                    var lifeinsDate_sixMonth = new Date(lifeinsDate.setMonth(lifeinsDate.getMonth() + 6));
                                    if (curDate.getMonth() == lifeinsDate_sixMonth.getMonth()) {
                                        curDate.setTime(lifeinsDate_sixMonth.getTime());
                                    }
                                    if (curDate >= Data.LifeInsDate && curDate < lifeinsDate_sixMonth) {
                                        objects[19].Editable = true;
                                    } else {
                                        objects[19].Editable = false;
                                    }
                                } else {
                                    objects[19].Editable = false;
                                }

                            }
                            //end mS4DK907060
                        }

                        oModel.setData(aDeclarData);
                        this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                    }
                    //end

                    if (Data.Addl3 === '02') {
                        ViewModel.setProperty("/Probation", 'Probation');
                    } else {
                        ViewModel.setProperty("/Probation", '');
                    }
                }

                if (this._MobileBill) {
                    ViewModel.setProperty("/MobileNo", Data.Mobileno);
                    ViewModel.setProperty("/MobilePorted", Data.Mobileport);

                    //Begin of addition of code for TR S4DK901834
                    MobileEligibity = Data.Maxpric;
                    ViewModel.setProperty("/MobileEligibilityAmt", (Data.Maxpric).trim()); //Mobile Eligibility
                    ViewModel.setProperty("/PerMobileNo", Data.Msg); //Personal Mobile No
                    ViewModel.setProperty("/AllowMobSubmission", Data.Mis11);
                    //End of addition of code for TR S4DK901834
                }
                if (this._newsPaperBill) {


                    MobileEligibity = Data.Maxpric;


                }

                if (this._InternetBill) {
                    ViewModel.setProperty("/MobileNo", Data.Mobileno);
                    ViewModel.setProperty("/MobilePorted", Data.Mobileport);

                    //Begin of addition of code for TR S4DK901834
                    MobileEligibity = Data.Maxpric;
                    ViewModel.setProperty("/MobileEligibilityAmt", (Data.Maxpric).trim()); //Mobile Eligibility
                    ViewModel.setProperty("/PerMobileNo", Data.Msg); //Personal Mobile No
                    ViewModel.setProperty("/AllowMobSubmission", Data.Mis11);
                    //End of addition of code for TR S4DK901834
                }

                if (this._HMEBill) {
                    ViewModel.setProperty("/MobileNo", Data.Mobileno);
                    ViewModel.setProperty("/MobilePorted", Data.Mobileport);

                    //Begin of addition of code for TR S4DK901834
                    MobileEligibity = Data.Maxpric;
                    ViewModel.setProperty("/MobileEligibilityAmt", (Data.Maxpric).trim()); //Mobile Eligibility
                    ViewModel.setProperty("/PerMobileNo", Data.Msg); //Personal Mobile No
                    ViewModel.setProperty("/AllowMobSubmission", Data.Mis11);
                    //End of addition of code for TR S4DK901834
                }

                if (this._RefBill) {
                    ViewModel.setProperty("/MobileNo", Data.Mobileno);
                    ViewModel.setProperty("/MobilePorted", Data.Mobileport);

                    //Begin of addition of code for TR S4DK901834
                    MobileEligibity = Data.Maxpric;
                    ViewModel.setProperty("/MobileEligibilityAmt", (Data.Maxpric).trim()); //Mobile Eligibility
                    ViewModel.setProperty("/PerMobileNo", Data.Msg); //Personal Mobile No
                    ViewModel.setProperty("/AllowMobSubmission", Data.Mis11);
                    //End of addition of code for TR S4DK901834
                }

                if (this._DisBill) {
                    debugger;
                    ViewModel.setProperty("/DisabType", Data.DisabType);
                    ViewModel.setProperty("/LeavesAvailVal", Data.LeavAvail);
                    ViewModel.setProperty("/FinalEligbly", parseFloat(Data.EliLit).toFixed(2));
                    this._onDaysforCalculation();

                    //Begin of addition of code for TR S4DK901834
                    MobileEligibity = Data.Maxpric;
                    ViewModel.setProperty("/MobileEligibilityAmt", parseFloat(Data.Maxpric).toFixed(2)); //Mobile Eligibility
                    ViewModel.setProperty("/PerMobileNo", Data.Msg); //Personal Mobile No
                    ViewModel.setProperty("/AllowMobSubmission", Data.Mis11);
                    //End of addition of code for TR S4DK901834
                }

                if (this._EVBill) {
                    if (Data.Addl4 == 'Level1' || Data.Addl4 == 'Level98') {
                        if (Data.Addl4 == 'Level98') {
                            var sMonthYr = ViewModel.getProperty("/MonthYearVal");
                            if (Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                                sMessage = "You can Claim for Fuel from November 2021!";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        }

                        //Begin of addtion of code for TR S4DK901914 / S4DK901963
                        if (Data.Addl4 == 'Level1') {
                            var sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                                sSelectedReimType = ViewModel.getProperty("/SelectedReimType");
                            if (sSelectedReimType == "bomReimb" && Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                                // sMessage = "Under Development, Kindly try after 17.12.2021";
                                // this._MessageBox(sMessage, bCompact);
                                // return;
                                ViewModel.setProperty("/FuelLevel1JultoOctVisible", true);
                                ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", true);
                                ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                            } else {
                                ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                                ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                                ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                            }
                        }

                        if (sSelectedReimType == "bomDeclare") {
                            ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                            ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                            ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                        }
                        //End of addition of code for TR S4DK901914 / S4DK901963
                    } else {
                        sMessage = "YOU ARE NOT ELIGIBLE FOR CLAIM";
                        this._MessageBox(sMessage, bCompact);
                        ViewModel.setProperty("/MonthYearVal", '');
                        return;
                    }
                }


                if (this._EVBill) {
                    ViewModel.setProperty("/ElgbleLitreVal", Data.EliLit);
                    ViewModel.setProperty("/ElgbleLitreValDeclare", Data.Mis4);
                    ViewModel.setProperty("/ElgbleLitreValReim", Data.Mis3);
                    ViewModel.setProperty("/VehPersonalUse", Data.Mis1);
                    ViewModel.setProperty("/MobileRechAmt", Data.Mis2);
                    ViewModel.setProperty("/WashingAllwnceLmt", Data.Mis6);
                    ViewModel.setProperty("/DgmFlag", Data.Mis7);
                    ViewModel.setProperty("/RepMaint", Data.Repmaint);
                    ViewModel.setProperty("/LeavesAvailVal", Data.LeavAvail);
                    ViewModel.setProperty("/FinalEligbly", Data.EliLit);
                    ViewModel.setProperty("/LDMRoleval", Data.Ldmrole);
                    ViewModel.setProperty("/DriverNameval", Data.Drivename);
                    ViewModel.setProperty("/DriverStrtDateval", Data.Driverdate);
                    ViewModel.setProperty("/DriverCategoryval", Data.Drivtxt);
                    ViewModel.setProperty("/vehpurscmeval", Data.Scheme);
                    ViewModel.setProperty("/Outmaj1", Data.Outmaj1);
                    ViewModel.setProperty("/Outmaj2", Data.Outmaj2);
                    ViewModel.setProperty("/Outmaj3", Data.Outmaj3);
                    ViewModel.setProperty("/Maxhrs", Data.Maxhrs);
                    ViewModel.setProperty("/Minhrs", Data.Minhrs);
                    ViewModel.setProperty("/Hltinsur", Data.Hltinsur);
                    ViewModel.setProperty("/Lifeinsur", Data.Lifeinsur);
                    ViewModel.setProperty("/Uniform", Data.Uniform);
                    ViewModel.setProperty("/Fevbonus", Data.Fevbonus);
                    ViewModel.setProperty("/Maxpric", Data.Maxpric);
                    ViewModel.setProperty("/Drisalary", Data.Drisalary.trim());
                    ViewModel.setProperty("/Drivtot", Data.Drivtot);

                    ViewModel.setProperty("/AddWrkValue", Data.Mis9.trim());
                    ViewModel.setProperty("/AddWrkValueTot", Data.Mis10.trim());

                    //Begin of addition of code for TR S4DK901522
                    if (Data.Addl4 == "Level1" || Data.Addl4 == "Level98") {
                        if (Data.LeavAvail == "") {
                            ViewModel.setProperty("/LeavesAvailVal", '0');
                        } else if (Data.LeavAvail != "") {
                            this._onDaysforCalculation();
                            this._onLeavesAvailChange();
                        }
                    }
                    //End of addition of code for TR S4DK901522

                    if (Data.Addl4 === 'Level2' || Data.Addl4 === 'Level99') {
                        var oModel = new JSONModel(),
                            object = {},
                            objects = {},
                            aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();
                        object = Object.assign({}, aDeclarData);
                        objects = Object.assign({}, object.Declare);
                        objects[5].declaration = Data.Drisalary.trim();
                        objects[25].declaration = Data.Repmaint.trim();

                        oModel.setData(aDeclarData);
                        this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');

                        if (Data.LeavAvail == "") {
                            ViewModel.setProperty("/LeavesAvailVal", '0');
                        } else if (Data.LeavAvail != "") {
                            this._onDaysforCalculation();
                            this._onLeavesAvailChange();
                        }
                    }

                    var monthSelec = this.getView().byId("bomMonthYear").getValue();
                    var curDate = new Date(monthSelec.split("-")[0] + "-01-" + monthSelec.split("-")[1]);

                    if (ViewModel.getProperty("/SelectedReimType") == 'bomReimb') {
                        if (Data.Addl4 == "Level1" || Data.Addl4 == "Level2" || Data.Addl4 == "Level20" || Data.Addl4 == "Level97" ||
                            Data.Addl4 == "Level98") {
                            var oModel = new JSONModel(),
                                object = {},
                                objects = {},
                                aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();
                            object = Object.assign({}, aDeclarData);
                            objects = Object.assign({}, object.Declare);

                            if (Data.LifeInsDate) {
                                Data.LifeInsDate.setDate("01");
                                if (curDate.getMonth() == Data.LifeInsDate.getMonth()) {
                                    curDate.setTime(Data.LifeInsDate.getTime());
                                }

                                if (Data.Lifeinsur != "X") {
                                    var lifeinsDate = new Date(Data.LifeInsDate);
                                    var lifeinsDate_sixMonth = new Date(lifeinsDate.setMonth(lifeinsDate.getMonth() + 6));
                                    if (curDate.getMonth() == lifeinsDate_sixMonth.getMonth()) {
                                        curDate.setTime(lifeinsDate_sixMonth.getTime());
                                    }
                                    if (curDate >= Data.LifeInsDate && curDate < lifeinsDate_sixMonth) {
                                        objects[19].Editable = true;
                                    } else {
                                        objects[19].Editable = false;
                                    }
                                } else {
                                    objects[19].Editable = false;
                                }

                            }
                            //end mS4DK907060
                        }
                        oModel.setData(aDeclarData);
                        this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                    }
                    //end

                    if (Data.Addl3 === '02') {
                        ViewModel.setProperty("/Probation", 'Probation');
                    } else {
                        ViewModel.setProperty("/Probation", '');
                    }
                }

                //Begin of addition of code for TR S4DK901746
                if (this._FuelBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", false);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", true);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                } else if (this._FuelBill && (Data.Addl4 == "Level2")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                } else {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);

                    ViewModel.setProperty("/Maxpric", Data.Maxpric); //S4DK904282
                }
                //End of addition of code for TR S4DK901746

                if (this._EVBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", false);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", true);
                } else if (this._EVBill) {
                    ViewModel.setProperty("/TypeOfClaim", false);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", true);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);

                    ViewModel.setProperty("/Maxpric", Data.Maxpric); //S4DK904282
                }


                if (this._newsPaperBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }

                if (this._MobileBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }

                if (this._HMEBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }

                if (this._RefBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }

                if (this._DisBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }

                if (this._InternetBill && (Data.Addl4 == "Level1" || Data.Addl4 == "Level98")) {
                    ViewModel.setProperty("/TypeOfClaim", true);
                    ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false);
                    ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                }
            },

            _onbomHeaderReadFail: function (oErr) {
                debugger;
                this.getView().setBusy(false);
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText; //commented for TR S4DK901702

                this.getView().byId("idSubmit").setEnabled(false); //Added for TR S4DK914338
                this.getView().byId("idCancel").setEnabled(false); //Added for TR S4DK914338

                sMessage = JSON.parse(oErr.responseText).error.innererror.errordetails[0].message; //Added for TR S4DK901702
                // sMessage = oErr.responseText;
                this._MessageBox(sMessage, bCompact);
            },

            _onbomVehReadFail: function (oErr) {
                this.getView().setBusy(false);
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText; //commented for TR S4DK901702

                this._MessageBox(sMessage, bCompact);
            },

            _onLeavesAvailChange: function (oEvt) {
                this._onFinalElgbltyCalc1();

                //Begin of Addition of code for TR S4DK902408 - Making Rate, Litres and Amount as initial
                var ViewModel = this.getView().getModel("ViewModel"),
                    CadreType = ViewModel.getProperty("/CadreType"),
                    sReim = ViewModel.getProperty("/SelectedReimType");
                if ((CadreType === 'Level1' || CadreType === 'Level98') && sReim === 'bomReimb') {
                    ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                    ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                    ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                }
                //End of Addition of code for TR S4DK902408

                // S4DK905236 last day
                var aAgmTabData = this.getView().byId("idAGMTable").getModel("AGMTabModel").getData(),
                    indx1, ViewModel = this.getView().getModel("ViewModel"),
                    sLeavesAvailVal = ViewModel.getProperty("/LeavesAvailVal"),
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sProperty, sTotalDays;

                var monthSelec = this.getView().byId("bomMonthYear").getValue();
                var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                //end

                //S4DK905236            
                this._calNoOfLeaveDays();
            },

            _calNoOfLeaveDays: function (oEvt) { //S4DK905236
                var aAgmTabData = this.getView().byId("idAGMTable").getModel("AGMTabModel").getData(),
                    indx, ViewModel = this.getView().getModel("ViewModel"),
                    sTotalDays = 0,
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sProperty, sAmount, sClaimAmt = 0;

                for (indx = 0; indx < aAgmTabData.length; indx++) {
                    sTotalDays = parseFloat(sTotalDays) + parseFloat(aAgmTabData[indx].Billno);
                    if (parseFloat(sTotalDays) > parseFloat(sDaysForCalc)) {
                        aAgmTabData[indx].Billno = '';
                        aAgmTabData[indx].Amount = '';
                        this.getView().byId("idAGMTable").getModel("AGMTabModel").refresh();
                        sMessage = "Total No. of Days should not exceed" + " " + sDaysForCalc + "!";
                        this._MessageBox(sMessage, bCompact);
                    }

                    if (aAgmTabData[indx].Rate && aAgmTabData[indx].Billno) {
                        sAmount = parseFloat(aAgmTabData[indx].Billno) * parseFloat(aAgmTabData[indx].Rate);
                        aAgmTabData[indx].Amount = sAmount.toFixed(2);
                    } else {
                        aAgmTabData[indx].Amount = '';
                    }
                    sClaimAmt = Number(sClaimAmt) + Number(aAgmTabData[indx].Amount);
                }

                //S4DK906265
                if (ViewModel.getProperty("/DgmFlag") == "AGM") {
                    var aFinalEligbly = ViewModel.getProperty("/FinalEligbly");
                    if (sClaimAmt > aFinalEligbly) {
                        sClaimAmt = parseFloat(aFinalEligbly);
                    }
                }
                // end S4DK906265

                ViewModel.setProperty("/AGMBillTotalAmt", sClaimAmt.toFixed(2));
                // end
            },

            _onVechicalNotUsedEnter: function (oEvt) {
                var sVal = oEvt.getSource().getValue(),
                    ViewModel = this.getView().getModel("ViewModel"),
                    dasforCalc = ViewModel.getProperty("/DaysCalcVal"),
                    sDaysConsidered = parseFloat(dasforCalc) - parseFloat(sVal);
                ViewModel.setProperty("/TotalNoDaysConsideredVal", sDaysConsidered);
            },

            _onFinalElgbltyCalc1: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sLeavesAvail = ViewModel.getProperty("/LeavesAvailVal"),
                    sProperty = '/LeavesAvailVal',
                    sDaysNo,
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    sEligbleLitre = ViewModel.getProperty("/ElgbleLitreVal"),
                    sSelectedReimType = ViewModel.getProperty("/SelectedReimType"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    CadreType = ViewModel.getProperty("/CadreType"),
                    sDgmFalg = ViewModel.getProperty("/DgmFlag"),
                    sDays, sResult,
                    sMessage, sFinalElgble, sFinalElgbleDiff, sEligibleAmountperDay;

                this._sDaysNo = sDaysForCalc; // added due to support issue S4DK903472

                // S4DK903881
                var monthSelec = this.getView().byId("bomMonthYear").getValue();
                var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                // S4DK903881 end

                //S4DK906633
                var aCompare = 10;
                if (sDgmFalg === 'AGM' && sSelectedReimType == "bomReimb") {
                    // aCompare = 7;
                    aCompare = 10;
                }

                //end

                if (sLeavesAvail && this.RegexOnlyNum.test(sLeavesAvail)) {
                    if (sLeavesAvail && parseFloat(sLeavesAvail) > aCompare) { //S4DK906633
                        if (sEligbleLitre) {
                            if (((CadreType === 'Level97' || CadreType === 'Level95') || (CadreType === 'Level2' && sDgmFalg === 'DGM')
                                    //S4DK905236
                                    ||
                                    (CadreType === 'Level2' && sDgmFalg === 'ZM'))
                                //end
                                &&
                                sSelectedReimType === 'bomDeclare') {
                                sEligibleAmountperDay = parseFloat(sEligbleLitre);
                            } else {
                                // sEligibleAmountperDay = parseFloat(sEligbleLitre) / parseFloat(this._sDaysNo); // S4DK903881
                                sEligibleAmountperDay = parseFloat(sEligbleLitre) / parseFloat(daysInMonth); //S4DK903881

                            }
                            //  sFinalElgbleDiff = parseFloat(this._sDaysNo) - parseFloat(sLeavesAvail); //// S4DK903881
                            sFinalElgbleDiff = parseFloat(daysInMonth) - parseFloat(sLeavesAvail); // S4DK903881
                            sFinalElgble = parseFloat(sEligibleAmountperDay) * parseFloat(sFinalElgbleDiff);
                            ViewModel.setProperty("/FinalEligbly", (sFinalElgble.toFixed(2)).toString());
                        }
                    } else {
                        if (((CadreType === 'Level95' || CadreType === 'Level97') || (CadreType === 'Level2' && sDgmFalg === 'DGM') ||
                                (CadreType === 'Level2' && sDgmFalg === 'ZM')
                            ) && sSelectedReimType === 'bomDeclare') {
                            // sFinalElgbleDiff = parseFloat(this._sDaysNo) - Number(sLeavesAvail);
                            sFinalElgbleDiff = parseFloat(daysInMonth) - parseFloat(sLeavesAvail); // S4DK903881
                            sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));

                            if (sDgmFalg === 'AGM') { //S4DK906399
                                if (monthSelec.split("-")[0] == "02") {
                                    sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));
                                } else {
                                    sResult = (parseFloat(sEligbleLitre) * 30);
                                }
                            }

                            ViewModel.setProperty("/FinalEligbly", (parseFloat(sResult)).toFixed(2));
                        } else {
                            ViewModel.setProperty("/FinalEligbly", parseFloat(sEligbleLitre).toFixed(2));
                        }
                        // ViewModel.setProperty("/FinalEligbly", (parseFloat(sEligbleLitre).toFixed(2)).toString());
                    }
                } else {
                    // ViewModel.setProperty("/FinalEligbly", '');
                    if (((CadreType === 'Level95' || CadreType === 'Level97') || (CadreType === 'Level2' && sDgmFalg === 'DGM') ||
                            (CadreType === 'Level2' && sDgmFalg === 'ZM')
                        ) && sSelectedReimType === 'bomDeclare') {
                        // sFinalElgbleDiff = parseFloat(this._sDaysNo) - Number(sLeavesAvail);
                        sFinalElgbleDiff = parseFloat(daysInMonth);
                        sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));

                        if (sDgmFalg === 'AGM') { //S4DK906399
                            if (monthSelec.split("-")[0] == "02") {
                                sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));

                            } else {
                                sResult = (parseFloat(sEligbleLitre) * 30);

                            }
                        }

                        ViewModel.setProperty("/FinalEligbly", (parseFloat(sResult)).toFixed(2));

                        //S4DK905236 last day
                        if (this.getView().byId("idAGMTable").getModel("AGMTabModel").getData()[0].Billno == "") {
                            sResult = "";
                            ViewModel.setProperty("/FinalEligbly", sResult);
                        }
                        //end
                    } else {
                        ViewModel.setProperty("/FinalEligbly", parseFloat(sEligbleLitre).toFixed(2));
                    }
                    this._onNumericValidation(sLeavesAvail, sProperty);
                }
                this._onDaysforCalculation();

            },

            _onFinalElgbltyCalc: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sLeavesAvail = ViewModel.getProperty("/LeavesAvailVal"),
                    sProperty = '/LeavesAvailVal',
                    sDaysNo,
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    sEligbleLitre = ViewModel.getProperty("/ElgbleLitreVal"),
                    sSelectedReimType = ViewModel.getProperty("/SelectedReimType"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    CadreType = ViewModel.getProperty("/CadreType"),
                    sDgmFalg = ViewModel.getProperty("/DgmFlag"),
                    sDays, sResult,
                    sMessage, sFinalElgble, sFinalElgbleDiff, sEligibleAmountperDay;

                this._sDaysNo = sDaysForCalc; // added due to support issue S4DK903472

                // S4DK903881
                var monthSelec = this.getView().byId("bomMonthYear").getValue();
                var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                // S4DK903881 end

                if (sLeavesAvail && this.RegexOnlyNum.test(sLeavesAvail)) {
                    if (sLeavesAvail && parseFloat(sLeavesAvail) > 10) {
                        if (sEligbleLitre) {
                            if (((CadreType === 'Level97' || CadreType === 'Level95') || (CadreType === 'Level2' && sDgmFalg === 'DGM')
                                    //S4DK905236
                                    ||
                                    (CadreType === 'Level2' && sDgmFalg === 'ZM'))
                                //end
                                &&
                                sSelectedReimType === 'bomDeclare') {
                                sEligibleAmountperDay = parseFloat(sEligbleLitre);
                            } else {
                                // sEligibleAmountperDay = parseFloat(sEligbleLitre) / parseFloat(this._sDaysNo); // S4DK903881
                                sEligibleAmountperDay = parseFloat(sEligbleLitre) / parseFloat(daysInMonth); //S4DK903881

                            }
                            //  sFinalElgbleDiff = parseFloat(this._sDaysNo) - parseFloat(sLeavesAvail); //// S4DK903881
                            sFinalElgbleDiff = parseFloat(daysInMonth) - parseFloat(sLeavesAvail); // S4DK903881
                            sFinalElgble = parseFloat(sEligibleAmountperDay) * parseFloat(sFinalElgbleDiff);
                            ViewModel.setProperty("/FinalEligbly", (sFinalElgble.toFixed(2)).toString());
                        }
                    } else {
                        if (((CadreType === 'Level95' || CadreType === 'Level97') || (CadreType === 'Level2' && sDgmFalg === 'DGM') ||
                                (CadreType === 'Level2' && sDgmFalg === 'ZM')
                            ) && sSelectedReimType === 'bomDeclare') {
                            // sFinalElgbleDiff = parseFloat(this._sDaysNo) - Number(sLeavesAvail);
                            sFinalElgbleDiff = parseFloat(daysInMonth) - parseFloat(sLeavesAvail); // S4DK903881
                            sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));

                            ViewModel.setProperty("/FinalEligbly", (parseFloat(sResult)).toFixed(2));
                        } else {
                            ViewModel.setProperty("/FinalEligbly", parseFloat(sEligbleLitre).toFixed(2));
                        }
                    }
                } else {
                    // ViewModel.setProperty("/FinalEligbly", '');
                    if (((CadreType === 'Level95' || CadreType === 'Level97') || (CadreType === 'Level2' && sDgmFalg === 'DGM') ||
                            (CadreType === 'Level2' && sDgmFalg === 'ZM')
                        ) && sSelectedReimType === 'bomDeclare') {
                        // sFinalElgbleDiff = parseFloat(this._sDaysNo) - Number(sLeavesAvail);
                        sFinalElgbleDiff = parseFloat(daysInMonth) - parseFloat(sLeavesAvail); // S4DK903881
                        sResult = (parseFloat(sEligbleLitre) * parseFloat(sFinalElgbleDiff));

                        ViewModel.setProperty("/FinalEligbly", (parseFloat(sResult)).toFixed(2));
                    } else {
                        ViewModel.setProperty("/FinalEligbly", parseFloat(sEligbleLitre).toFixed(2));
                    }
                    this._onNumericValidation(sLeavesAvail, sProperty);
                }
                this._onDaysforCalculation();
            },

            _onDaysConsiderChange: function (oEvt) {
                this.oVal = oEvt.getSource().getValue();
                var sProperty;

                var validation = this._onNumericValidation(this.oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    return;
                }

                // S4DK905236 last day
                var aAgmTabData = this.getView().byId("idAGMTable").getModel("AGMTabModel").getData(),
                    indx1, ViewModel = this.getView().getModel("ViewModel"),
                    sLeavesAvailVal = ViewModel.getProperty("/LeavesAvailVal"),
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sProperty, sTotalDays;

                var monthSelec = this.getView().byId("bomMonthYear").getValue();
                var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                //end


                this._calNoOfLeaveDays(); //S4DK905236
                this._onFinalElgbltyCalc1(); //S4DK905236 last day

            },

            _onExpenseIncuredChange: function (oEvt) {
                var aAgmTabData = this.getView().byId("idAGMTable").getModel("AGMTabModel").getData(),
                    indx, ViewModel = this.getView().getModel("ViewModel"),
                    sTotalDays = 0,
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sEligbleprDay = ViewModel.getProperty("/ElgbleLitreValDeclare"),
                    sMessage, oVal = oEvt.getSource().getValue(),
                    sProperty, sAmount, sClaimAmt = 0;

                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    return;
                }
                for (indx = 0; indx < aAgmTabData.length; indx++) {
                    if (parseFloat(aAgmTabData[indx].Rate) > parseFloat(sEligbleprDay)) {
                        aAgmTabData[indx].Rate = '';
                        aAgmTabData[indx].Amount = '';
                        sMessage = "You are exceeding Limit" + " " + sEligbleprDay + "Rs" + "!";
                        this._MessageBox(sMessage, bCompact);

                    }
                    if (aAgmTabData[indx].Billno && aAgmTabData[indx].Rate) {
                        sAmount = parseFloat(aAgmTabData[indx].Rate) * parseFloat(aAgmTabData[indx].Billno);
                        aAgmTabData[indx].Amount = sAmount.toFixed(2);
                    } else {
                        aAgmTabData[indx].Amount = '';
                    }
                    sClaimAmt = Number(sClaimAmt) + Number(aAgmTabData[indx].Amount);
                }

                //S4DK906265
                if (ViewModel.getProperty("/DgmFlag") == "AGM") {
                    var aFinalEligbly = ViewModel.getProperty("/FinalEligbly");
                    if (sClaimAmt > aFinalEligbly) {
                        sClaimAmt = parseFloat(aFinalEligbly);
                    }
                }
                // end S4DK906265

                ViewModel.setProperty("/AGMBillTotalAmt", sClaimAmt.toFixed(2));

            },

            _onFuelExpenseIncured: function (oEvt) {
                var oVal = oEvt.getSource().getValue(),
                    sProperty = '/FuleExpenseIncuredval';
                // if (Number(monthymotEligiblity) < Number(oVal)) {
                //     this.getView().byId("idSancAmt").setValue(parseFloat(monthymotEligiblity).toFixed(2));
                // }
                // else {
                //     this.getView().byId("idSancAmt").setValue(parseFloat(oVal).toFixed(2));
                // }
                this._onNumericValidation(oVal, sProperty);

            },
            _onChangeClaimAmount: function (oEvt) {
                var oVal = oEvt.getSource().getValue(),
                    sProperty = '/FuelBillTotalAmt';
                this._onNumericValidation(oVal, sProperty);

                if (Number(MobileEligibity) < Number(oVal)) {
                    this.getView().byId("idSancAmt").setValue(parseFloat(MobileEligibity).toFixed(2));
                } else {
                    this.getView().byId("idSancAmt").setValue(parseFloat(oVal).toFixed(2));
                }
            },

            _onNumericValidation: function (pVal, pProperty) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, ViewModel = this.getView().getModel("ViewModel");
                if (pVal && !this.RegexOnlyNum.test(pVal)) {
                    sMessage = "Negative values and Alphanumerics are not allowed!";
                    this._MessageBox(sMessage, bCompact);
                    ViewModel.setProperty(pProperty, '');
                    if (this._FuelBill) {
                        this._onDaysforCalculation();
                    }
                    return pVal;
                }
            },

            // History Call Get
            _onClaimHistory: function (oEvt) {
                var sPernr, sReqId, sReimType, sMthyrs, sNewspapersale, sAmtclaim, aFilters = [],
                    ViewModel = this.getView().getModel("ViewModel"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    sOtherPerson = ViewModel.getProperty("/RefNoValue"),
                    sMthyrs = ViewModel.getProperty("/MonthYearVal");

                if (sClaimforPersn === 'Self') {
                    var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                    sPernr = fnGetuser.substring(2, 7);

                    // sPernr = '30125'; // '99999999' '30474' //dummy
                    // sPernr = '25801';
                    // sPernr = '32990';
                    // sPernr = '30144';
                    // sPernr = '21906';
                    sReqId = '1'; // '1' 2021111912182230474
                } else {
                    sPernr = sOtherPerson;
                    sReqId = '1';
                }

                if (this._FuelBill) {
                    sReimType = 'Fuel';
                    sAmtclaim = ViewModel.getProperty("/FuelBillTotalAmt");
                } else if (this._newsPaperBill) {
                    sReimType = 'NewsPaper';
                    sNewspapersale = ViewModel.getProperty("/NewsSalesProceed");
                    sAmtclaim = ViewModel.getProperty("/NetAmountNewaPpr");
                    aFilters.push(new Filter("Newspapersale",
                        FilterOperator.EQ,
                        sNewspapersale
                    ))
                } else if (this._MobileBill) {
                    sReimType = 'Mobile'
                    sAmtclaim = ViewModel.getProperty("/MobileBillTotalAmt");
                } else if (this._InternetBill) {
                    sReimType = 'High Speed Internet'
                    sAmtclaim = ViewModel.getProperty("/MobileBillTotalAmt");
                } else if (this._HMEBill) {
                    sReimType = 'House Maintenance Expense'
                    sAmtclaim = ViewModel.getProperty("/Amount_FuelLevel0to4");
                } else if (this._EVBill) {
                    sReimType = 'E-VEHICLE'
                    sAmtclaim = ViewModel.getProperty("/Amount_FuelLevel0to4");
                } else if (this._RefBill) {
                    sReimType = 'Refreshment'
                    sAmtclaim = ViewModel.getProperty("/Amount_FuelLevel0to4");
                } else if (this._DisBill) {
                    sReimType = 'Disability'
                    sAmtclaim = ViewModel.getProperty("/Amount_FuelLevel0to4");
                }

                aFilters.push(new Filter("Reimtypd",
                    FilterOperator.EQ,
                    sReimType
                ))
                aFilters.push(new Filter("Pernr",
                    FilterOperator.EQ,
                    sPernr
                ))
                aFilters.push(new Filter("Reqid",
                    FilterOperator.EQ,
                    sReqId
                ))

                aFilters.push(new Filter("Amtclaim",
                    FilterOperator.EQ,
                    sAmtclaim
                ))

                this.getView().setBusy(true);
                this.getModel().read("/LISTDISPLAYSet", {
                    filters: aFilters,
                    success: this._onbomClaimHistorySuccess.bind(this),
                    console: this._onbomClaimHistoryFail.bind(this)
                });
            },

            _onbomClaimHistorySuccess: function (oData, Res) {
                this.getView().setBusy(false);
                var arrData = oData.results,
                    ViewModel = this.getView().getModel("ViewModel"),
                    oClaimHistMdl = new JSONModel();
                oClaimHistMdl.setData(arrData);
                this.getView().byId("idClaimHistoryTable").setModel(oClaimHistMdl, 'ClaimHistoryModel');
                ViewModel.setProperty("/ClaimHistoryTab", true);
                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
            },

            _onbomClaimHistoryFail: function (oErr) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText;
                this.getView().setBusy(false);
                this._MessageBox(sMessage, bCompact);
            },

            // Submit for HME , Ref
            _onSubmitBtnPress: function (oEvt) {


                debugger;
                var oDataResult = {},
                    oReimHeadData = {},
                    aReimItemData = [],
                    ViewModel = this.getView().getModel("ViewModel"),
                    snotApplforMnth,
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sDeclarChkBox = ViewModel.getProperty("/CheckBoxDeclar"),
                    sSelecetedVehTyp = ViewModel.getProperty("/SelecetedVehTyp"),
                    sSelectedReimType = ViewModel.getProperty("/SelectedReimType"),
                    sCadreType = ViewModel.getProperty("/CadreType"),
                    sClaiMType = ViewModel.getProperty("/SelectedReimType"),
                    sDgmFalg = ViewModel.getProperty("/DgmFlag"),
                    index, arrData = [],
                    atabData = [],
                    sVehTyp, sAddl1, sMessage;
                snotApplforMnth = ViewModel.getProperty("/NotApplicbleforMonth");
                if (this._FuelBill) {

                    //Begin of addition of code for TR S4DK901824
                    //Fuel submission allowed to Level 0 (Level98) only after Nov 2021
                    if (sCadreType == 'Level98') {
                        var sMthyrs = ViewModel.getProperty("/MonthYearVal");
                        if (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11) {
                            sMessage = "You can Claim for Fuel from November 2021!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK901824

                    oReimHeadData.Reimtypd = 'Fuel';
                    if (sSelecetedVehTyp === 'bom2Wheeler') {
                        sVehTyp = '13';
                    } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                        sVehTyp = '12';
                    }
                    oReimHeadData.VehTyp = sVehTyp;
                    oReimHeadData.Zdays = ViewModel.getProperty("/DaysCalcVal");
                    oReimHeadData.LeavAvail = ViewModel.getProperty("/LeavesAvailVal");
                    oReimHeadData.Regno = ViewModel.getProperty("/RegNoVal");
                    var sRegnoValid = this.getView().byId("idCombReg")._getSelectedItemText();
                    var sRegNoVis = ViewModel.getProperty("/RegNo");
                    oReimHeadData.Fueltype = ViewModel.getProperty("/FuelTypeVal");
                    oReimHeadData.EliLit = ViewModel.getProperty("/ElgbleLitreVal");
                    oReimHeadData.Mis4 = ViewModel.getProperty("/ElgbleLitreValDeclare");
                    oReimHeadData.Addl5 = ViewModel.getProperty("/FinalEligbly");
                    oReimHeadData.Expincured = ViewModel.getProperty("/FuleExpenseIncuredval");
                    oReimHeadData.Ldmrole = ViewModel.getProperty("/LDMRoleval");
                    oReimHeadData.Drivename = ViewModel.getProperty("/DriverNameval");
                    oReimHeadData.Driverdate = ViewModel.getProperty("/DriverStrtDateval");
                    oReimHeadData.Drivtxt = ViewModel.getProperty("/DriverCategoryval");
                    oReimHeadData.Scheme = ViewModel.getProperty("/vehpurscmeval");
                    oReimHeadData.Maxpric = ViewModel.getProperty("/Maxpric");
                    oReimHeadData.Mis7 = ViewModel.getProperty("/DgmFlag");

                    if (sRegnoValid == '' && sRegNoVis == true) {
                        sMessage = "Please select Registration No";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    if (oReimHeadData.Fueltype == 'ELECTRIC') {
                        sMessage = "Please punch under 'E-VEHICLE' reimbursement";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    //Begin of addition of code for TR S4DK902067
                    if (ViewModel.getProperty("/FuleExpenseIncured")) { //visible property check for Expenses Incured field
                        if (!ViewModel.getProperty("/FuleExpenseIncuredval")) {
                            sMessage = "Expense Incured field can not be 0 or left empty!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK902067

                    if ((sCadreType == 'Level2' || sCadreType == 'Level99') && sClaiMType == 'bomReimb') {
                        var aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData(),
                            indx, object = {},
                            objects = {};
                        object = Object.assign({}, aDeclarData);
                        objects = Object.assign({}, object.Declare);
                        var Outmaj1 = ViewModel.getProperty("/Outmaj1"),
                            Outmaj2 = ViewModel.getProperty("/Outmaj2"),
                            Outmaj3 = ViewModel.getProperty("/Outmaj3"),
                            Maxhrs = ViewModel.getProperty("/Maxhrs"),
                            Minhrs = ViewModel.getProperty("/Minhrs");
                        oReimHeadData.Mis1 = ViewModel.getProperty("/VehPersonalUse");
                        oReimHeadData.Mis2 = ViewModel.getProperty("/MobileRechAmt");
                        oReimHeadData.Mis3 = ViewModel.getProperty("/ElgbleLitreValAGMDeclare");
                        oReimHeadData.Mis4 = ViewModel.getProperty("/ElgbleLitreValDeclare");
                        oReimHeadData.Outmaj1 = ViewModel.getProperty("/Outmaj1");
                        oReimHeadData.Outmaj2 = ViewModel.getProperty("/Outmaj2");
                        oReimHeadData.Outmaj3 = ViewModel.getProperty("/Outmaj3");
                        oReimHeadData.Maxhrs = ViewModel.getProperty("/Maxhrs");
                        oReimHeadData.Minhrs = ViewModel.getProperty("/Minhrs");

                        oReimHeadData.Hltinsur = ViewModel.getProperty("/Hltinsur");
                        oReimHeadData.Lifeinsur = ViewModel.getProperty("/Lifeinsur");
                        oReimHeadData.Uniform = ViewModel.getProperty("/Uniform");
                        oReimHeadData.Fevbonus = ViewModel.getProperty("/Fevbonus");
                        oReimHeadData.Maxpric = ViewModel.getProperty("/Maxpric");

                        oReimHeadData.Meterbegmonth = objects[0].declaration.toString();
                        oReimHeadData.Meterend = objects[1].declaration.toString();

                        // //S4DK903881 start
                        if (oReimHeadData.Meterbegmonth == "" || oReimHeadData.Meterbegmonth == 0) {
                            sMessage = "'Meter reading at beginning of the month' is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                        if (oReimHeadData.Meterend == "" || oReimHeadData.Meterend == 0) {
                            sMessage = "'Meter reading at end of the month' is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                        // // S4DK903881 end

                        oReimHeadData.Tottunveh = objects[2].declaration.toString();
                        oReimHeadData.Totusaveh = objects[3].declaration.toString();
                        oReimHeadData.Amtpdperpur = objects[4].declaration.toString();
                        oReimHeadData.Drisalary = objects[5].declaration.toString();
                        oReimHeadData.Washallo = objects[6].declaration.toString();
                        oReimHeadData.Mobilerec = objects[7].declaration.toString();
                        oReimHeadData.Outduties1 = (Number(objects[8].declaration) * Number(Outmaj1)).toString();
                        oReimHeadData.Outduties2 = (Number(objects[9].declaration) * Number(Outmaj2)).toString();
                        oReimHeadData.Outduties3 = (Number(objects[10].declaration) * Number(Outmaj3)).toString();
                        oReimHeadData.Outduties4 = (Number(oReimHeadData.Outduties1) + Number(oReimHeadData.Outduties2) + Number(oReimHeadData.Outduties3)).toString();
                        oReimHeadData.Addwkhrs = objects[12].declaration.toString();
                        oReimHeadData.Addpayaddwork = objects[13].declaration.toString();
                        oReimHeadData.Addsunholi1 = (Number(objects[14].declaration) * Number(Minhrs)).toString(); //S4DK906399 exchange min max
                        oReimHeadData.Addsunholi2 = (Number(objects[15].declaration) * Number(Maxhrs)).toString(); //S4DK906399
                        oReimHeadData.Addsunholi3 = (Number(oReimHeadData.Addsunholi1) + Number(oReimHeadData.Addsunholi2)).toString();
                        oReimHeadData.Healthinsu = objects[17].declaration.toString();
                        oReimHeadData.Accidinsu = objects[18].declaration.toString();
                        oReimHeadData.Lifeinsu = objects[19].declaration.toString();
                        oReimHeadData.Uniformpur = objects[20].declaration.toString();
                        oReimHeadData.Uniformexp = objects[21].declaration.toString();
                        oReimHeadData.Tollchar = objects[22].declaration.toString();
                        oReimHeadData.Festbonus = objects[23].declaration.toString();
                        oReimHeadData.Festbonusdate = objects[24].declaration.toString();
                        oReimHeadData.Repmaint = objects[25].declaration.toString();
                        oReimHeadData.Drivtot = objects[26].declaration.toString();
                        oReimHeadData.Mis8 = objects[27].declaration.toString();
                    }
                    if ((sCadreType === 'Level95' || sCadreType === 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && sClaiMType === 'bomDeclare')
                        //S4DK905015 support issue for adding dgmflag != ZM
                        ||
                        (sCadreType === 'Level2' && sDgmFalg === 'ZM' && sClaiMType === 'bomDeclare')) {
                        //end

                        if (sClaiMType === 'bomDeclare') { //S4DK905613
                            //S4DK905236 last day
                            if (ViewModel.getProperty("/FinalEligbly") == "") {
                                sMessage = "Final Eligibility can not be left empty while submitting the request.";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                            //end
                        }

                        atabData = this.getView().byId("idAGMTable").getModel('AGMTabModel').getData();

                        if (sClaiMType === 'bomDeclare') { //S4DK905613
                            //S4DK905236 last day
                            var cCount = 0,
                                addn = 0;
                            for (var z = 0; z < atabData.length; z++) {
                                if (atabData[z].Billno == "") {
                                    cCount++;
                                }
                                addn = addn + parseFloat(atabData[z].Billno);
                            }
                            if (cCount > 0) {
                                sMessage = "'No of days considered' can not be left empty while submitting the request.";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }

                            // S4DK905236 last day
                        }

                        var sLeavesAvailVal = ViewModel.getProperty("/LeavesAvailVal"),
                            sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                            bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                            sMessage, sProperty, sTotalDays;

                        var monthSelec = this.getView().byId("bomMonthYear").getValue();
                        var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                        if (sLeavesAvailVal == "" || sLeavesAvailVal == 0) {
                            sTotalDays = parseFloat(addn);
                            if (parseFloat(sTotalDays) < parseFloat(daysInMonth)) {
                                sMessage = "Total No. of Days should not be less than" + " " + daysInMonth + "!";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        } else {
                            sTotalDays = parseFloat(sLeavesAvailVal) + parseFloat(addn);
                            if (parseFloat(sTotalDays) < parseFloat(daysInMonth)) {
                                sMessage = "Total No. of Days should not be less than" + " " + (daysInMonth - parseFloat(sLeavesAvailVal)) + "!";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        }

                        //end

                        if (ViewModel.getProperty("/AGMBillTotalAmt")) {
                            oReimHeadData.Amtclaim = ViewModel.getProperty("/AGMBillTotalAmt").toString();
                        }
                    } else {
                        atabData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData();

                        //Begin of Commenting for TR S4DK901746
                        // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                        // Validation - Making item level data "Required" for submission
                        // S4DK903881  start  //S4DK904003
                        if (sSelectedReimType == "bomReimb") {
                            for (index = 0; index < atabData.length; index++) {
                                if (atabData[index].Litre == "" || atabData[index].Rate == "") {

                                    sMessage = "Litre and Rate can not be left empty while submitting the request.";
                                    this._MessageBox(sMessage, bCompact);
                                    return;
                                }
                            }
                        }
                        //end S4DK903881
                        // ------------End of changes for fix TR S4DK901368 -------------------------
                        //End of Commenting for TR S4DK901746

                        oReimHeadData.Amtclaim = ViewModel.getProperty("/FuelBillTotalAmt").toString();

                        if (!oReimHeadData.Drivename && sClaiMType == 'bomReimb' && sCadreType === 'Level2') {
                            snotApplforMnth = 'D';
                        }
                    }

                    arrData = atabData;
                } else if (this._EVBill) {

                    //Begin of addition of code for TR S4DK901824
                    //Fuel submission allowed to Level 0 (Level98) only after Nov 2021
                    if (sCadreType == 'Level98') {
                        var sMthyrs = ViewModel.getProperty("/MonthYearVal");
                        if (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11) {
                            sMessage = "You can Claim for Fuel from November 2021!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK901824

                    oReimHeadData.Reimtypd = 'E-VEHICLE';
                    if (sSelecetedVehTyp === 'bom2Wheeler') {
                        sVehTyp = '13';
                    } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                        sVehTyp = '12';
                    }
                    oReimHeadData.VehTyp = sVehTyp;
                    oReimHeadData.Zdays = ViewModel.getProperty("/DaysCalcVal");
                    oReimHeadData.LeavAvail = ViewModel.getProperty("/LeavesAvailVal");
                    oReimHeadData.Regno = ViewModel.getProperty("/RegNoVal");
                    var sRegnoValid = this.getView().byId("idCombReg")._getSelectedItemText();
                    var sRegNoVis = ViewModel.getProperty("/RegNo");
                    oReimHeadData.Fueltype = ViewModel.getProperty("/FuelTypeVal");
                    oReimHeadData.EliLit = ViewModel.getProperty("/ElgbleLitreVal");
                    oReimHeadData.Mis4 = ViewModel.getProperty("/ElgbleLitreValDeclare");
                    oReimHeadData.Addl5 = ViewModel.getProperty("/FinalEligbly");
                    oReimHeadData.Expincured = ViewModel.getProperty("/FuleExpenseIncuredval");
                    oReimHeadData.Ldmrole = ViewModel.getProperty("/LDMRoleval");
                    oReimHeadData.Drivename = ViewModel.getProperty("/DriverNameval");
                    oReimHeadData.Driverdate = ViewModel.getProperty("/DriverStrtDateval");
                    oReimHeadData.Drivtxt = ViewModel.getProperty("/DriverCategoryval");
                    oReimHeadData.Scheme = ViewModel.getProperty("/vehpurscmeval");
                    oReimHeadData.Maxpric = ViewModel.getProperty("/Maxpric");
                    oReimHeadData.Mis7 = ViewModel.getProperty("/DgmFlag");

                    if (sRegnoValid == '' && sRegNoVis == true) {
                        sMessage = "Please select Registration No";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    if (oReimHeadData.Fueltype != 'ELECTRIC') {
                        sMessage = "Please punch under 'Fuel Bill' reimbursement";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    //Begin of addition of code for TR S4DK902067
                    if (ViewModel.getProperty("/FuleExpenseIncured")) { //visible property check for Expenses Incured field
                        if (!ViewModel.getProperty("/FuleExpenseIncuredval")) {
                            sMessage = "Expense Incured field can not be 0 or left empty!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK902067

                    if ((sCadreType == 'Level2' || sCadreType == 'Level99') && sClaiMType == 'bomReimb') {
                        var aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData(),
                            indx, object = {},
                            objects = {};
                        object = Object.assign({}, aDeclarData);
                        objects = Object.assign({}, object.Declare);
                        var Outmaj1 = ViewModel.getProperty("/Outmaj1"),
                            Outmaj2 = ViewModel.getProperty("/Outmaj2"),
                            Outmaj3 = ViewModel.getProperty("/Outmaj3"),
                            Maxhrs = ViewModel.getProperty("/Maxhrs"),
                            Minhrs = ViewModel.getProperty("/Minhrs");
                        oReimHeadData.Mis1 = ViewModel.getProperty("/VehPersonalUse");
                        oReimHeadData.Mis2 = ViewModel.getProperty("/MobileRechAmt");
                        oReimHeadData.Mis3 = ViewModel.getProperty("/ElgbleLitreValAGMDeclare");
                        oReimHeadData.Mis4 = ViewModel.getProperty("/ElgbleLitreValDeclare");
                        oReimHeadData.Outmaj1 = ViewModel.getProperty("/Outmaj1");
                        oReimHeadData.Outmaj2 = ViewModel.getProperty("/Outmaj2");
                        oReimHeadData.Outmaj3 = ViewModel.getProperty("/Outmaj3");
                        oReimHeadData.Maxhrs = ViewModel.getProperty("/Maxhrs");
                        oReimHeadData.Minhrs = ViewModel.getProperty("/Minhrs");

                        oReimHeadData.Hltinsur = ViewModel.getProperty("/Hltinsur");
                        oReimHeadData.Lifeinsur = ViewModel.getProperty("/Lifeinsur");
                        oReimHeadData.Uniform = ViewModel.getProperty("/Uniform");
                        oReimHeadData.Fevbonus = ViewModel.getProperty("/Fevbonus");
                        oReimHeadData.Maxpric = ViewModel.getProperty("/Maxpric");

                        oReimHeadData.Meterbegmonth = objects[0].declaration.toString();
                        oReimHeadData.Meterend = objects[1].declaration.toString();

                        // //S4DK903881 start
                        if (oReimHeadData.Meterbegmonth == "" || oReimHeadData.Meterbegmonth == 0) {
                            sMessage = "'Meter reading at beginning of the month' is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                        if (oReimHeadData.Meterend == "" || oReimHeadData.Meterend == 0) {
                            sMessage = "'Meter reading at end of the month' is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                        // S4DK903881 end

                        oReimHeadData.Tottunveh = objects[2].declaration.toString();
                        oReimHeadData.Totusaveh = objects[3].declaration.toString();
                        oReimHeadData.Amtpdperpur = objects[4].declaration.toString();
                        oReimHeadData.Drisalary = objects[5].declaration.toString();
                        oReimHeadData.Washallo = objects[6].declaration.toString();
                        oReimHeadData.Mobilerec = objects[7].declaration.toString();
                        oReimHeadData.Outduties1 = (Number(objects[8].declaration) * Number(Outmaj1)).toString();
                        oReimHeadData.Outduties2 = (Number(objects[9].declaration) * Number(Outmaj2)).toString();
                        oReimHeadData.Outduties3 = (Number(objects[10].declaration) * Number(Outmaj3)).toString();
                        oReimHeadData.Outduties4 = (Number(oReimHeadData.Outduties1) + Number(oReimHeadData.Outduties2) + Number(oReimHeadData.Outduties3)).toString();
                        oReimHeadData.Addwkhrs = objects[12].declaration.toString();
                        oReimHeadData.Addpayaddwork = objects[13].declaration.toString();
                        oReimHeadData.Addsunholi1 = (Number(objects[14].declaration) * Number(Minhrs)).toString(); //S4DK906399 exchange min max
                        oReimHeadData.Addsunholi2 = (Number(objects[15].declaration) * Number(Maxhrs)).toString(); //S4DK906399
                        oReimHeadData.Addsunholi3 = (Number(oReimHeadData.Addsunholi1) + Number(oReimHeadData.Addsunholi2)).toString();
                        oReimHeadData.Healthinsu = objects[17].declaration.toString();
                        oReimHeadData.Accidinsu = objects[18].declaration.toString();
                        oReimHeadData.Lifeinsu = objects[19].declaration.toString();
                        oReimHeadData.Uniformpur = objects[20].declaration.toString();
                        oReimHeadData.Uniformexp = objects[21].declaration.toString();
                        oReimHeadData.Tollchar = objects[22].declaration.toString();
                        oReimHeadData.Festbonus = objects[23].declaration.toString();
                        oReimHeadData.Festbonusdate = objects[24].declaration.toString();
                        oReimHeadData.Repmaint = objects[25].declaration.toString();
                        oReimHeadData.Drivtot = objects[26].declaration.toString();
                        oReimHeadData.Mis8 = objects[27].declaration.toString();
                    }
                    if ((sCadreType === 'Level95' || sCadreType === 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && sClaiMType === 'bomDeclare')
                        //S4DK905015 support issue for adding dgmflag != ZM
                        ||
                        (sCadreType === 'Level2' && sDgmFalg === 'ZM' && sClaiMType === 'bomDeclare')) {
                        //end

                        if (sClaiMType === 'bomDeclare') { //S4DK905613
                            //S4DK905236 last day
                            if (ViewModel.getProperty("/FinalEligbly") == "") {
                                sMessage = "Final Eligibility can not be left empty while submitting the request.";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                            //end
                        }

                        atabData = this.getView().byId("idAGMTable").getModel('AGMTabModel').getData();

                        if (sClaiMType === 'bomDeclare') { //S4DK905613
                            //S4DK905236 last day
                            var cCount = 0,
                                addn = 0;
                            for (var z = 0; z < atabData.length; z++) {
                                if (atabData[z].Billno == "") {
                                    cCount++;
                                }
                                addn = addn + parseFloat(atabData[z].Billno);
                            }
                            if (cCount > 0) {
                                sMessage = "'No of days considered' can not be left empty while submitting the request.";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }

                            // S4DK905236 last day
                        }

                        var sLeavesAvailVal = ViewModel.getProperty("/LeavesAvailVal"),
                            sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                            bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                            sMessage, sProperty, sTotalDays;

                        var monthSelec = this.getView().byId("bomMonthYear").getValue();
                        var daysInMonth = new Date(monthSelec.split("-")[1], monthSelec.split("-")[0], 0).getDate();

                        if (sLeavesAvailVal == "" || sLeavesAvailVal == 0) {
                            sTotalDays = parseFloat(addn);
                            if (parseFloat(sTotalDays) < parseFloat(daysInMonth)) {
                                sMessage = "Total No. of Days should not be less than" + " " + daysInMonth + "!";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        } else {
                            sTotalDays = parseFloat(sLeavesAvailVal) + parseFloat(addn);
                            if (parseFloat(sTotalDays) < parseFloat(daysInMonth)) {
                                sMessage = "Total No. of Days should not be less than" + " " + (daysInMonth - parseFloat(sLeavesAvailVal)) + "!";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        }

                        //end

                        if (ViewModel.getProperty("/AGMBillTotalAmt")) {
                            oReimHeadData.Amtclaim = ViewModel.getProperty("/AGMBillTotalAmt").toString();
                        }
                    } else {
                        atabData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData();

                        //Begin of Commenting for TR S4DK901746
                        // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                        // Validation - Making item level data "Required" for submission
                        // S4DK903881  start  //S4DK904003
                        if (sSelectedReimType == "bomReimb") {
                            for (index = 0; index < atabData.length; index++) {
                                if (atabData[index].Litre == "" || atabData[index].Rate == "") {

                                    sMessage = "Litre and Rate can not be left empty while submitting the request.";
                                    this._MessageBox(sMessage, bCompact);
                                    return;
                                }
                            }
                        }
                        //end S4DK903881
                        // ------------End of changes for fix TR S4DK901368 -------------------------
                        //End of Commenting for TR S4DK901746

                        oReimHeadData.Amtclaim = ViewModel.getProperty("/FuelBillTotalAmt").toString();

                        if (!oReimHeadData.Drivename && sClaiMType == 'bomReimb' && sCadreType === 'Level2') {
                            snotApplforMnth = 'D';
                        }
                    }

                    arrData = atabData;
                } else if (this._newsPaperBill) {

                    //S4DK904282
                    // if(parseFloat(ViewModel.getProperty("/NetAmountNewaPpr")) < 0){
                    //     sMessage = "Net Payable Amount can not be negative.";
                    //     this._MessageBox(sMessage, bCompact);
                    //    return;
                    // }
                    // end

                    var aFinalNetAmount;

                    //S4DK904282
                    if (sCadreType === 'Level98') {
                        aFinalNetAmount = ViewModel.getProperty("/NewsTotalAmt");
                    } else {
                        aFinalNetAmount = ViewModel.getProperty("/NetAmountNewaPpr");
                    }


                    if (parseFloat(aFinalNetAmount) < 0 || parseFloat(aFinalNetAmount) == 0) {
                        sMessage = "Net Payable amount is 0/-Ve value due to eligibility amount. Hence you cannot raise the request.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //end


                    oReimHeadData.Reimtypd = 'NewsPaper';
                    atabData = this.getView().byId("idNewsPaperTable").getModel('NewsPaperTabModel').getData();
                    // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                    // Validation - Making item level data "Required" for submission
                    if (sSelectedReimType == "bomReimb") {
                        for (index = 0; index < atabData.length; index++) {
                            if (atabData[index].Billno == "" || atabData[index].Billdate == "" || atabData[index].Newspaper == "" || atabData[index].Amount == "") {

                                sMessage = "Item such as Bill No, Bill Date, Newspaper/Magzine type and Amount can not be empty";
                                this._MessageBox(sMessage, bCompact);
                                return;
                            }
                        }
                    }
                    // ------------End of changes for fix TR S4DK901368 -------------------------
                    arrData = atabData;
                    for (index = 0; index < arrData.length; index++) {
                        var sSelectedNewsPpr = this.getView().byId("idNewsPaperTable").getItems()[index].getCells()[2].getSelectedItem().getText();
                        arrData[index].Newspaper = sSelectedNewsPpr;
                    }
                    oReimHeadData.Newspapersale = ViewModel.getProperty("/NewsSalesProceed");


                    if (oReimHeadData.Newspapersale) {
                        oReimHeadData.Amtclaim = ViewModel.getProperty("/NetAmountNewaPpr").toString();
                    } else {
                        oReimHeadData.Amtclaim = ViewModel.getProperty("/NewsTotalAmt").toString();
                    }


                    oReimHeadData.Tot = ViewModel.getProperty("/NewsTotalAmt").toString();

                } else if (this._MobileBill) {

                    //Begin of addition of changes for TR S4DK901834
                    if (ViewModel.getProperty("/AllowMobSubmission") == '') {
                        sMessage = "Kindly port out your mobile number from Airtel Corporate Plan!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of changes for TR S4DK901834

                    if (ViewModel.getProperty("/MobilePorted") == 'Yes') {
                        if (ViewModel.getProperty("/MobileNo") == ViewModel.getProperty("/PerMobileNo")) { //added for TR S4DK901834
                            sMessage = "User not allowed to Request Mobile Bill!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        } //added for TR S4DK901834
                    } else {
                        oReimHeadData.Reimtypd = 'Mobile'
                        oReimHeadData.Mobileport = ViewModel.getProperty("/MobilePorted");
                        oReimHeadData.Msg = ViewModel.getProperty("/PerMobileNo");
                    }
                    oReimHeadData.Amtclaim = ViewModel.getProperty("/MobileBillTotalAmt").toString();

                    //Begin of addition of code for TR S4DK901834
                    if (!oReimHeadData.Amtclaim) {
                        sMessage = "Claim Amount cannot be 0 or left empty.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834

                    atabData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                    // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                    // Validation - Making item level data "Required" for submission
                    if (sSelectedReimType == "bomReimb") {
                        //Begin of commenting for TR S4DK901834
                        // for (index = 0; index < atabData.length; index++) {
                        //     if (atabData[index].Billno == "" || atabData[index].Billdate == "" || atabData[index].Amount == "") {

                        //         sMessage = "Item such as Bill No, Bill Date and Claim Amount can not be empty";
                        //         this._MessageBox(sMessage, bCompact);
                        //         return;
                        //     }
                        // }
                        //End of commenting for TR S4DK901834

                        //Begin of addition of code for TR S4DK901834
                        sMessage = "Cannot Claim Reimbursement Basis!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                        //End of addition of code for TR S4DK901834
                    }
                    // ------------End of changes for fix TR S4DK901368 -------------------------
                    arrData = atabData;
                } else if (this._InternetBill) {

                    //Begin of addition of changes for TR S4DK901834
                    // if (ViewModel.getProperty("/AllowMobSubmission") == '') {
                    //     sMessage = "Kindly port out your mobile number from Airtel Corporate Plan!";
                    //     this._MessageBox(sMessage, bCompact);
                    //     return;
                    // }
                    //End of addition of changes for TR S4DK901834

                    // if (ViewModel.getProperty("/MobilePorted") == 'Yes') {
                    //     if (ViewModel.getProperty("/MobileNo") == ViewModel.getProperty("/PerMobileNo")) { //added for TR S4DK901834
                    //         sMessage = "User not allowed to Request Mobile Bill!";
                    //         this._MessageBox(sMessage, bCompact);
                    //         return;
                    //     } //added for TR S4DK901834
                    // } else {
                    //     oReimHeadData.Reimtypd = 'High Speed Internet'
                    //     oReimHeadData.Mobileport = ViewModel.getProperty("/MobilePorted");
                    //     oReimHeadData.Msg = ViewModel.getProperty("/PerMobileNo");
                    // }
                    oReimHeadData.Reimtypd = 'High Speed Internet'
                    oReimHeadData.Amtclaim = ViewModel.getProperty("/MobileBillTotalAmt").toString();

                    //Begin of addition of code for TR S4DK901834
                    if (!oReimHeadData.Amtclaim) {
                        sMessage = "Claim Amount cannot be 0 or left empty.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834

                    atabData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                    // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                    // Validation - Making item level data "Required" for submission
                    if (sSelectedReimType == "bomReimb") {
                        //Begin of commenting for TR S4DK901834
                        // for (index = 0; index < atabData.length; index++) {
                        //     if (atabData[index].Billno == "" || atabData[index].Billdate == "" || atabData[index].Amount == "") {

                        //         sMessage = "Item such as Bill No, Bill Date and Claim Amount can not be empty";
                        //         this._MessageBox(sMessage, bCompact);
                        //         return;
                        //     }
                        // }
                        //End of commenting for TR S4DK901834

                        //Begin of addition of code for TR S4DK901834
                        sMessage = "Cannot Claim Reimbursement Basis!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                        //End of addition of code for TR S4DK901834
                    }
                    // ------------End of changes for fix TR S4DK901368 -------------------------
                    arrData = atabData;
                } else if (this._HMEBill) {

                    //Begin of addition of changes for TR S4DK901834
                    // if (ViewModel.getProperty("/AllowMobSubmission") == '') {
                    //     sMessage = "Kindly port out your mobile number from Airtel Corporate Plan!";
                    //     this._MessageBox(sMessage, bCompact);
                    //     return;
                    // }
                    //End of addition of changes for TR S4DK901834

                    // if (ViewModel.getProperty("/MobilePorted") == 'Yes') {
                    //     if (ViewModel.getProperty("/MobileNo") == ViewModel.getProperty("/PerMobileNo")) { //added for TR S4DK901834
                    //         sMessage = "User not allowed to Request Mobile Bill!";
                    //         this._MessageBox(sMessage, bCompact);
                    //         return;
                    //     } //added for TR S4DK901834
                    // } else {
                    //     oReimHeadData.Reimtypd = 'High Speed Internet'
                    //     oReimHeadData.Mobileport = ViewModel.getProperty("/MobilePorted");
                    //     oReimHeadData.Msg = ViewModel.getProperty("/PerMobileNo");
                    // }
                    oReimHeadData.Reimtypd = 'House Maintenance Expense'
                    oReimHeadData.Amtclaim = ViewModel.getProperty("/FuelBillTotalAmt").toString();

                    //Begin of addition of code for TR S4DK901834
                    if (!oReimHeadData.Amtclaim) {
                        sMessage = "Claim Amount cannot be 0 or left empty.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834

                    atabData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                    // ------------Begin of changes for fix TR S4DK901368 / S4DK901379 -------------------------
                    // Validation - Making item level data "Required" for submission
                    if (sSelectedReimType == "bomReimb") {
                        //Begin of commenting for TR S4DK901834
                        // for (index = 0; index < atabData.length; index++) {
                        //     if (atabData[index].Billno == "" || atabData[index].Billdate == "" || atabData[index].Amount == "") {

                        //         sMessage = "Item such as Bill No, Bill Date and Claim Amount can not be empty";
                        //         this._MessageBox(sMessage, bCompact);
                        //         return;
                        //     }
                        // }
                        //End of commenting for TR S4DK901834

                        //Begin of addition of code for TR S4DK901834
                        sMessage = "Cannot Claim Reimbursement Basis!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                        //End of addition of code for TR S4DK901834
                    }
                    // ------------End of changes for fix TR S4DK901368 -------------------------
                    arrData = atabData;
                }
                // Refreshment
                else if (this._RefBill) {

                    oReimHeadData.Reimtypd = 'Refreshment'
                    oReimHeadData.Amtclaim = ViewModel.getProperty("/FuelBillTotalAmt").toString();

                    if (!oReimHeadData.Amtclaim) {
                        sMessage = "Claim Amount cannot be 0 or left empty.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    atabData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();

                    if (sSelectedReimType == "bomReimb") {

                        sMessage = "Cannot Claim Reimbursement Basis!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    arrData = atabData;
                }
                // Disability
                else if (this._DisBill) {

                    oReimHeadData.Reimtypd = 'Disability'
                    oReimHeadData.Amtclaim = ViewModel.getProperty("/FuelBillTotalAmt").toString();

                    // if (!oReimHeadData.Amtclaim || oReimHeadData.Amtclaim > 0) {
                    if (!oReimHeadData.Amtclaim) {
                        sMessage = "Claim Amount to be greater than 0.";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    oReimHeadData.DisabType = ViewModel.getProperty("/DisabType");
                    oReimHeadData.EliLit = ViewModel.getProperty("/FinalEligbly");
                    oReimHeadData.Zdays = ViewModel.getProperty("/DaysCalcVal");
                    oReimHeadData.LeavAvail = ViewModel.getProperty("/LeavesAvailVal");
                    oReimHeadData.Maxpric = ViewModel.getProperty("/MobileEligibilityAmt");

                    atabData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();

                    if (sSelectedReimType == "bomReimb") {

                        sMessage = "Cannot Claim Reimbursement Basis!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    arrData = atabData;
                }
                if (sSelectedReimType == 'bomReimb') {
                    sAddl1 = 'R';
                } else if (sSelectedReimType === 'bomDeclare') {
                    sAddl1 = 'D';
                }
                oReimHeadData.Addl1 = sAddl1;
                oReimHeadData.Addl4 = sCadreType;
                oReimHeadData.Mthyrs = ViewModel.getProperty("/MonthYearVal");
                oReimHeadData.Pfno = ViewModel.getProperty("/Pfno");
                oReimHeadData.Name = ViewModel.getProperty("/Name");
                oReimHeadData.Cadre = ViewModel.getProperty("/Cadre");
                oReimHeadData.Branch = ViewModel.getProperty("/Branch");
                oReimHeadData.Zone = ViewModel.getProperty("/Zone");
                oReimHeadData.Scalclaim = ViewModel.getProperty("/ScaleValue");

                aReimItemData = arrData;
                oReimHeadData.ReimitemSet = aReimItemData;
                arrData = [];
                atabData = [], aReimItemData = [];
                debugger;

                if ((sDeclarChkBox && !snotApplforMnth && !this._FuelBill) || (this._FuelBill && sDeclarChkBox && oReimHeadData.Addl1 === 'D' && !snotApplforMnth) ||
                    (this._FuelBill && sDeclarChkBox && oReimHeadData.Addl1 === 'R' && (sCadreType !== 'Level95' || sCadreType !== 'Level97') && oReimHeadData.Regno && !snotApplforMnth) ||
                    (this._FuelBill && sDeclarChkBox && oReimHeadData.Addl1 === 'R' && (sCadreType === 'Level95' || sCadreType === 'Level97') && !snotApplforMnth)) {
                    this.getView().setBusy(true);
                    this.getModel().create("/ReimHeadSet", oReimHeadData, {
                        success: this._onbomSubmitReqCreateSuccess.bind(this),
                        error: this._onbomSubmitReqCreateFail.bind(this)
                    })
                } else if (snotApplforMnth) {
                    if (snotApplforMnth == 'X') {
                        // sMessage = "You are on Leave for the month, cannot claim!";
                        sMessage = "You are on Sabbatical/Suspension/unauthorised/LWP Leave for the month, cannot claim!";
                        this._MessageBox(sMessage, bCompact);
                    } else if (snotApplforMnth == 'B') {
                        sMessage = "Employee should belong to same Branch!";
                        this._MessageBox(sMessage, bCompact);

                    } else if (snotApplforMnth == 'C') {
                        sMessage = "Employee is neither PTS nor SUBSTAFF!";
                        this._MessageBox(sMessage, bCompact);
                    } else if (snotApplforMnth == 'O') {
                        sMessage = "Claim for this Month is already Raised / Approved!";
                        this._MessageBox(sMessage, bCompact);
                    } else if (snotApplforMnth == 'R') {
                        sMessage = "Claim for this Month is already Raised / Approved!";
                        this._MessageBox(sMessage, bCompact);
                    } else if (snotApplforMnth == 'D') {
                        sMessage = "Driver name is not maintained, cannot claim!";
                        this._MessageBox(sMessage, bCompact);
                    }

                } else if (this._FuelBill && !sRegnoValid && sRegNoVis == true) {
                    sMessage = "Cannot claim without registration No!";
                    this._MessageBox(sMessage, bCompact);
                } else if (!sDeclarChkBox) {
                    sMessage = "Please Agree Declaration!";
                    this._MessageBox(sMessage, bCompact);
                }


            },

            _MessageBox: function (pMessage, bCompact) {
                MessageBox.warning(
                    pMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : "",
                        // ,
                        // onClose: function (oAction) { ViewModel.setProperty("/SelectedReimType", ''); }
                    }
                );
            },
            _MessageBox1: function (pMessage, bCompact) {
                var that = this;
                MessageBox.warning(
                    pMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : "",
                        onClose: function (sAction) {
                            if (sAction === "OK") {
                                that._onInitAppData();
                            }
                        }
                    }
                );
            },

            _onDelcareValChange: function (oEvent) {
                debugger;
                var aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData(),
                    indx, object = {},
                    objects = {},
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sTotal, dasysForCalc, sDay1, sDay2, sDay3, ViewModel = this.getView().getModel("ViewModel"),
                    sDriveSal = ViewModel.getProperty("/Drisalary"),
                    sAddWrkValue = ViewModel.getProperty("/AddWrkValue"),
                    sAddWrkValueTot = ViewModel.getProperty("/AddWrkValueTot"),
                    VehPersonalUse = ViewModel.getProperty("/VehPersonalUse"),
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sMonth = sMonthYr.split("-")[0],
                    calcDays, calcDaysExtra,
                    MobileRechAmt = ViewModel.getProperty("/MobileRechAmt"),
                    WashingAllwnceLmt = ViewModel.getProperty("/WashingAllwnceLmt"),
                    FuelBillTotalAmt = ViewModel.getProperty("/FuelBillTotalAmt"),
                    RepairsMaintLmt = ViewModel.getProperty("/RepairsMaintLmt"),
                    sDaysForCalc = ViewModel.getProperty("/DaysCalcVal"),
                    sDate, pDate;

                var Outmaj1 = ViewModel.getProperty("/Outmaj1"),
                    Outmaj2 = ViewModel.getProperty("/Outmaj2"),
                    Outmaj3 = ViewModel.getProperty("/Outmaj3"),
                    Maxhrs = ViewModel.getProperty("/Maxhrs"),
                    Minhrs = ViewModel.getProperty("/Minhrs"),
                    Hltinsur = ViewModel.getProperty("/Hltinsur"),
                    Lifeinsur = ViewModel.getProperty("/Lifeinsur"),
                    Uniform = ViewModel.getProperty("/Uniform"),
                    Fevbonus = ViewModel.getProperty("/Fevbonus"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage;

                object = Object.assign({}, aDeclarData);
                objects = Object.assign({}, object.Declare);
                if (objects[0].declaration && objects[1].declaration) {
                    objects[2].declaration = Number(objects[1].declaration) - Number(objects[0].declaration);
                } else {
                    objects[2].declaration = '';
                }

                if (objects[3].declaration) {
                    if (/^[0-9]*$/.test(objects[3].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[3].declaration = "";
                        return;
                    } else {
                        if (objects[3].declaration && Number(objects[3].declaration) > Number(objects[2].declaration)) {
                            sMessage = "You cannot enter more than" + " " + objects[2].declaration + "Kms";
                            this._MessageBox(sMessage, bCompact);
                            objects[3].declaration = '';
                        }
                    }
                }

                if (objects[3].declaration && (sMonth === '03' || sMonth === '06' || sMonth === '09' || sMonth === '12')) {
                    var sEligble = (Number(VehPersonalUse) + Number(objects[3].declaration)) - 1500;
                    if (parseFloat(sEligble) > 0) {
                        objects[4].declaration = parseFloat(sEligble) * 1.25;
                    } else {
                        objects[4].declaration = '';
                    }
                }

                if (objects[6].declaration) {
                    if (/^[0-9]*$/.test(objects[6].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[6].declaration = "";
                        return;
                    } else {
                        if (objects[6].declaration && Number(objects[6].declaration) > Number(WashingAllwnceLmt)) {
                            sMessage = "You cannot enter more than" + " " + WashingAllwnceLmt + "Rs";
                            this._MessageBox(sMessage, bCompact);
                            objects[6].declaration = '';
                            // return;
                        }
                    }
                }

                if (objects[7].declaration) {
                    if (/^[0-9]*$/.test(objects[7].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[7].declaration = "";
                        return;
                    } else {
                        if (objects[7].declaration && Number(objects[7].declaration) > Number(MobileRechAmt)) {
                            sMessage = "You cannot enter more than" + " " + MobileRechAmt + "Rs";
                            this._MessageBox(sMessage, bCompact);
                            objects[7].declaration = '';
                            // return;
                        }
                    }
                }

                if (objects[8].declaration || objects[9].declaration || objects[10].declaration) {
                    if (/^[0-9]*$/.test(objects[8].declaration) === false || /^[0-9]*$/.test(objects[9].declaration) === false || /^[0-9]*$/.test(objects[10].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[8].declaration = "";
                        objects[9].declaration = "";
                        objects[10].declaration = "";
                        objects[11].declaration = '';
                        return;
                    } else {
                        if (objects[8].declaration || objects[9].declaration || objects[10].declaration) {
                            objects[11].declaration = Number(objects[8].declaration) + Number(objects[9].declaration) + Number(objects[10].declaration);
                        } else {
                            objects[11].declaration = '';
                        }
                    }
                }



                if (objects[12].declaration > 40) {
                    sMessage = "You can enter Maximum 40 Hours!";
                    this._MessageBox(sMessage, bCompact);
                    objects[12].declaration = "";
                }

                if (objects[12].declaration) {

                    if (/^[0-9]*$/.test(objects[12].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[12].declaration = "";
                        objects[13].declaration = "";
                        return;
                    } else {
                        objects[13].declaration = (Number(objects[12].declaration) * sAddWrkValue) > sAddWrkValueTot ? sAddWrkValueTot : (Number(objects[12].declaration) * sAddWrkValue);
                    }
                    // objects[13].declaration = (Number(objects[12].declaration) * sAddWrkValue) > sAddWrkValueTot ? sAddWrkValueTot : (Number(objects[12].declaration) * sAddWrkValue);
                } else {
                    objects[13].declaration = "";
                }


                if (objects[14].declaration || objects[15].declaration) {
                    if (/^[0-9]*$/.test(objects[14].declaration) === false || /^[0-9]*$/.test(objects[15].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[14].declaration = "";
                        objects[15].declaration = "";
                        objects[16].declaration = "";
                        return;
                    } else {
                        if (objects[14].declaration && objects[15].declaration) {
                            objects[16].declaration = Number(objects[15].declaration) + Number(objects[14].declaration);
                        }
                    }
                }


                if ((objects[20].declaration && !this._dateReg.test(objects[20].declaration))) {
                    sMessage = "Please enter valid date format!";
                    this._MessageBox(sMessage, bCompact);
                    objects[20].declaration = "";
                } else if (objects[20].declaration) {
                    var retunvala = this._dateValidate(objects[20].declaration.slice(0, 2), objects[20].declaration.slice(3, 5));
                    if (retunvala) {
                        objects[20].declaration = "";
                    } else {
                        sDate = new Date(objects[20].declaration.slice(6), objects[20].declaration.slice(3, 6) - 1, objects[20].declaration.slice(0, 2));
                        pDate = new Date();
                        if (sDate > pDate) {
                            sMessage = "Date cannot be greater than Today's date!";
                            this._MessageBox(sMessage, bCompact);
                            objects[20].declaration = "";
                        }
                    }
                }

                if ((objects[24].declaration && !this._dateReg.test(objects[24].declaration))) {
                    sMessage = "Please enter valid date format!";
                    this._MessageBox(sMessage, bCompact);
                    objects[24].declaration = "";
                } else if (objects[24].declaration) {
                    var retunvalb = this._dateValidate(objects[24].declaration.slice(0, 2), objects[24].declaration.slice(3, 5));
                    if (retunvalb) {
                        objects[24].declaration = "";
                    } else {
                        sDate = new Date(objects[24].declaration.slice(6), objects[24].declaration.slice(3, 6) - 1, objects[24].declaration.slice(0, 2));
                        pDate = new Date();
                        if (sDate > pDate) {
                            sMessage = "Date cannot be greater than Today's date!";
                            this._MessageBox(sMessage, bCompact);
                            objects[20].declaration = "";
                        }
                    }
                }

                // if (Number(objects[21].declaration) > 3000) {
                //     sMessage = "You can enter Maximum 3000/- Rs only!";
                //     this._MessageBox(sMessage, bCompact);
                //     objects[21].declaration = '';
                //     // return;
                // }

                if (objects[17].declaration) {
                    if (/^[0-9]*$/.test(objects[17].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[17].declaration = "";
                        return;
                    } else {
                        if (Number(objects[17].declaration) && Hltinsur) {
                            sMessage = "Heath Insurance can be claimed once in an Year!";
                            objects[17].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                        if (Number(objects[17].declaration) > 20000) { //changed to 20,000 from 6107 - TR S4DK902366
                            sMessage = "Heath Insurance Max Limit is 20000Rs!";
                            objects[17].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                    }
                }

                if (objects[19].declaration) {
                    if (/^[0-9]*$/.test(objects[19].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[19].declaration = "";
                        return;
                    } else {
                        if (Number(objects[19].declaration) && Lifeinsur) {
                            sMessage = "Life Insurance can be claimed once in an Year!";
                            objects[19].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                    }
                }

                if (objects[21].declaration) {
                    if (/^[0-9]*$/.test(objects[21].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[21].declaration = "";
                        return;
                    } else {

                        if (Number(objects[21].declaration) > 3000) {
                            sMessage = "You can enter Maximum 3000/- Rs only!";
                            this._MessageBox(sMessage, bCompact);
                            objects[21].declaration = '';
                            // return;
                        }

                        if (Number(objects[21].declaration) && Uniform) {
                            sMessage = "Uniform Expenses can be claimed once in a 2 year block!";
                            objects[21].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                    }
                }

                if (objects[23].declaration) {
                    if (/^[0-9]*$/.test(objects[23].declaration) === false) {
                        sMessage = "Negative values and Alphanumerics are not allowed!";
                        this._MessageBox(sMessage, bCompact);
                        objects[23].declaration = "";
                        return;
                    } else {
                        if (Number(objects[23].declaration) && Fevbonus) {
                            sMessage = "Maximum one month pay in an Year!";
                            objects[23].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                        if (Number(objects[23].declaration) > Number(objects[5].declaration)) {
                            sMessage = "Festival Bonus can t be greater than Driver s salary!";
                            objects[23].declaration = '';
                            this._MessageBox(sMessage, bCompact);
                            // return;
                        }
                    }
                }

                this._calcDays = Number(sDaysForCalc) - (Number(objects[8].declaration) + Number(objects[9].declaration) + Number(objects[10].declaration)) - (Number(objects[14].declaration) + Number(objects[15].declaration));

                if (Number(this._calcDays) < 0) {
                    sMessage = " Total No. of Outstation & Additional Days should not exceed" + " " + sDaysForCalc + "!";
                    objects[8].declaration = '';
                    objects[9].declaration = '';
                    objects[10].declaration = '';
                    objects[14].declaration = '';
                    objects[15].declaration = '';
                    this._MessageBox(sMessage, bCompact);
                    // return;
                }

                objects[11].declaration = (Number(objects[8].declaration) * Number(Outmaj1)) +
                    (Number(objects[9].declaration) * Number(Outmaj2)) + (Number(objects[10].declaration) * Number(Outmaj3));

                objects[16].declaration = (Number(objects[14].declaration) * Number(Minhrs)) +
                    (Number(objects[15].declaration) * Number(Maxhrs));

                var sResult = (Number(objects[5].declaration) + Number(objects[6].declaration) +
                    Number(objects[7].declaration) + Number(objects[11].declaration) +
                    Number(objects[13].declaration) + Number(objects[16].declaration) + Number(objects[17].declaration) +
                    Number(objects[18].declaration) + Number(objects[19].declaration) +
                    Number(objects[21].declaration) + Number(objects[22].declaration) +
                    Number(objects[23].declaration) + Number(objects[25].declaration)) - Number(objects[4].declaration);

                objects[26].declaration = Number(sResult);
                objects[27].declaration = Number(sResult) + Number(FuelBillTotalAmt);
            },

            _dateValidate: function (pDays, pMonth) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage;

                if (pMonth > 12) {
                    sMessage = "Month cannot be entered more than 12!";
                    this._MessageBox(sMessage, bCompact);
                    return;
                }

                switch (pMonth) {
                    case '01':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for January Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '02':
                        if (pDays > 29) {
                            sMessage = "Days cannot be entered more than 31 for February Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '03':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for March Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '04':
                        if (pDays > 30) {
                            sMessage = "Days cannot be entered more than 31 for April Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '05':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for May Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '06':
                        if (pDays > 30) {
                            sMessage = "Days cannot be entered more than 31 for June Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '07':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for July Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '08':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for August Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '09':
                        if (pDays > 30) {
                            sMessage = "Days cannot be entered more than 31 for September Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '10':
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for October Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    case '11':
                        if (pDays > 30) {
                            sMessage = "Days cannot be entered more than 31 for November Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                    default:
                        if (pDays > 31) {
                            sMessage = "Days cannot be entered more than 31 for December Month!";
                            this._MessageBox(sMessage, bCompact);
                            return true;
                        }
                        break;
                }

            },

            _onbomSubmitReqCreateSuccess: function (oEvt) {
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    that = this;
                this.getView().setBusy(false);
                if (oEvt.Msgtyp === 'S') {
                    MessageBox.success(
                        "Request" + ' ' + oEvt.Reqid + ' ' + "Created!", {
                            styleClass: bCompact ? "sapUiSizeCompact" : "",
                            onClose: function (sAction) {
                                if (that._FuelBill) {
                                    that._onPetrolReimPressData();
                                } else if (that._newsPaperBill) {
                                    that._onNewsPaperReimPressData();
                                } else if (that._MobileBill) {
                                    that._onMobileBillReimPressData();
                                } else if (that._InternetBill) {
                                    that._onInternetBillReimPressData();
                                } else if (that._HMEBill) {
                                    that._onHMEPressData();
                                } else if (that._EVBill) {
                                    that._onEVReimPressData();
                                } else if (that._RefBill) {
                                    that._onRefPressData(); //Refreshment
                                } else if (that._DisBill) {
                                    that._onDisPressData(); //Disability
                                }
                            }
                        }
                    );
                } else if (oEvt.Msgtyp === 'W') {
                    MessageBox.error(
                        "The CBS system is down.Kindly try after sometime", {
                            styleClass: bCompact ? "sapUiSizeCompact" : "",
                            onClose: function (sAction) {
                                if (that._FuelBill) {
                                    that._onPetrolReimPressData();
                                } else if (that._newsPaperBill) {
                                    that._onNewsPaperReimPressData();
                                } else if (that._MobileBill) {
                                    that._onMobileBillReimPressData();
                                } else if (that._InternetBill) {
                                    that._onInternetBillReimPressData();
                                } else if (that._HMEBill) {
                                    that._onHMEPressData();
                                } else if (that._EVBill) {
                                    that._onEVReimPressData();
                                } else if (that._RefBill) {
                                    that._onRefPressData(); //Refreshment
                                } else if (that._DisBill) {
                                    that._onDisPressData(); //Disability
                                }
                            }
                        }
                    );
                } else if ((oEvt.Msgtyp === 'E')) {
                    MessageBox.error(
                        "User cannot apply multiple requests in a month!", {
                            styleClass: bCompact ? "sapUiSizeCompact" : "",
                            onClose: function (sAction) {
                                if (that._FuelBill) {
                                    that._onPetrolReimPressData();
                                } else if (that._newsPaperBill) {
                                    that._onNewsPaperReimPressData();
                                } else if (that._MobileBill) {
                                    that._onMobileBillReimPressData();
                                } else if (that._InternetBill) {
                                    that._onInternetBillReimPressData();
                                } else if (that._HMEBill) {
                                    that._onHMEPressData();
                                } else if (that._EVBill) {
                                    that._onEVReimPressData();
                                } else if (that._RefBill) {
                                    that._onRefPressData(); //Refreshment
                                } else if (that._DisBill) {
                                    that._onDisPressData(); //Disability
                                }
                            }
                        }
                    );
                } else {
                    this._onbomSubmitReqCreateFail.bind(this);
                }
            },

            _onbomSubmitReqCreateFail: function (oErr) {
                // this.getView().setBusy(false);
                // var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                //     sMessage = oErr.responseText;
                // this._MessageBox(sMessage, bCompact);
                this.getView().setBusy(false);
                var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage = oErr.responseText;
                sMessage = JSON.parse(oErr.responseText).error.innererror.errordetails[0].message;
                this._MessageBox1(sMessage, bCompact);
            },



            _AGMEmptyModel: function (oEvt) {
                return [{
                    "Billno": '',
                    "Litre": '',
                    "Rate": '',
                    "Amount": ''
                }]
            },

            _FuelEmptyModel: function (oEvt) {
                return [{
                    "Billno": '',
                    "Billdate": '',
                    "Litre": '',
                    "Rate": '',
                    "Amount": ''
                }]
            },

            _NewsPaperEmptyModel: function (oEvt) {
                // commented for TR S4DK904593 and hard-coding the values of Newspaper in view - combobox

                //added for TR S4DK904593
                return [{
                    "Billno": '',
                    "Billdate": '',
                    "Newspaper": '',
                    "Amount": ''
                }]
            },

            _MobileEmptyModel: function (oEvt) {
                return [{
                    "Billno": '',
                    "Billdate": '',
                    "Amount": ''
                }]
            },

            _onAddNewsPaperTabRow: function (oEvt) {
                var aNewsPaperTabData = this._NewsPaperEmptyModel(),
                    arrFiltered = [],
                    ViewModel = this.getView().getModel("ViewModel"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    arrData = this.getView().byId("idNewsPaperTable").getModel('NewsPaperTabModel').getData(),
                    oNewsPaperModel = new JSONModel(),
                    sMessage;

                arrFiltered = arrData.filter(function (val, indx, ares) {
                    return val.Billno == '';
                })
                if (arrFiltered.length) {
                    sMessage = "Please enter the Bill Number to add new Row!";
                    this._MessageBox(sMessage, bCompact);

                } else {
                    arrData.push(aNewsPaperTabData[0]);
                }

                oNewsPaperModel.setData(arrData);
                this.getView().byId("idNewsPaperTable").setModel(oNewsPaperModel, 'NewsPaperTabModel');
            },

            _onAddMobileTabRow: function (oEvt) {
                var aMobileData = this._MobileEmptyModel(),
                    arrFiltered = [],
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData(),
                    oMobileModel = new JSONModel(),
                    sMessage;

                arrFiltered = arrData.filter(function (val, indx, ares) {
                    return val.Billno == '';
                })
                if (arrFiltered.length) {
                    sMessage = "Please enter the Empty Row to add new Row!";
                    this._MessageBox(sMessage, bCompact);
                } else {
                    arrData.push(aMobileData[0]);
                }
                oMobileModel.setData(arrData);
                this.getView().byId("idMobileBillTable").setModel(oMobileModel, 'MobileTabModel');
            },

            _onAddFuelTabRow: function (oEvt) {
                var aFuelData = this._FuelEmptyModel(),
                    arrFiltered = [],
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    arrData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData(),
                    oFuelModel = new JSONModel(),
                    sMessage;

                arrFiltered = arrData.filter(function (val, indx, ares) {
                    return val.Billno == '';
                })

                if (arrFiltered.length) {
                    sMessage = "Please enter the Empty Row to add new Row!";
                    this._MessageBox(sMessage, bCompact);

                } else {
                    arrData.push(aFuelData[0]);
                }
                oFuelModel.setData(arrData);
                this.getView().byId("idFuelTable").setModel(oFuelModel, 'FuelTabModel');
            },

            _onAddAGMTabRow: function (oEvt) {
                var aAGMData = this._AGMEmptyModel(),
                    arrFiltered = [],
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    arrData = this.getView().byId("idAGMTable").getModel('AGMTabModel').getData(),
                    oAGMModel = new JSONModel(),
                    sMessage;

                arrFiltered = arrData.filter(function (val, indx, ares) {
                    return val.Billno == '';
                })
                if (arrFiltered.length) {
                    sMessage = "Please enter the Empty Row to add new Row!";
                    this._MessageBox(sMessage, bCompact);
                } else {
                    arrData.push(aAGMData[0]);
                }
                oAGMModel.setData(arrData);
                this.getView().byId("idAGMTable").setModel(oAGMModel, 'AGMTabModel');
            },

            _onDeleteFuelTabrow: function (oEvt) {
                this._onDeleteRow();
            },

            _onDeleteNewsPaperTabrow: function (oEvt) {
                this._onDeleteRow();
            },

            _onDeleteMobileTabrow: function (oEvt) {
                this._onDeleteRow();
            },

            _onDeleteAGMTabrow: function (oEvt) {
                this._onDeleteRow();
            },

            _onDeleteRow: function (oEvt) {
                var arrData = [],
                    arrSelectedPaths = [],
                    oModel = new JSONModel(),
                    index, indx, arrDeleteRecs = [],
                    arrFinalData = [],
                    arrFilteredData = [],
                    ViewModel = this.getView().getModel("ViewModel"),
                    sDgmFalg = ViewModel.getProperty("/DgmFlag"),
                    sTotal = 0,
                    stotal = 0,
                    m,
                    aSelectedKey = ViewModel.getProperty("/SelectedReimType"),
                    object = {},
                    objects = {},
                    sSalesProc = ViewModel.getProperty("/NewsSalesProceed"),
                    sNewsAmt,
                    sCadreType = ViewModel.getProperty("/CadreType"),
                    oModelDecl = new JSONModel(),
                    aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();

                if (this._FuelBill) {
                    if ((sCadreType === 'Level95' || sCadreType === 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && aSelectedKey === 'bomDeclare') ||
                        (sCadreType === 'Level2' && sDgmFalg === 'ZM' && aSelectedKey === 'bomDeclare')) {
                        arrSelectedPaths = this.getView().byId("idAGMTable").getSelectedContextPaths();
                        arrData = this.getView().byId("idAGMTable").getModel('AGMTabModel').getData();
                    } else {
                        arrSelectedPaths = this.getView().byId("idFuelTable").getSelectedContextPaths();
                        arrData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData();
                    }
                } else if (this._newsPaperBill) {
                    arrSelectedPaths = this.getView().byId("idNewsPaperTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idNewsPaperTable").getModel('NewsPaperTabModel').getData();
                } else if (this._MobileBill) {
                    arrSelectedPaths = this.getView().byId("idMobileBillTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                } else if (this._InternetBill) {
                    arrSelectedPaths = this.getView().byId("idMobileBillTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                } else if (this._HMEBill) {
                    arrSelectedPaths = this.getView().byId("idMobileBillTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                } else if (this._RefBill) { // Refreshment
                    arrSelectedPaths = this.getView().byId("idMobileBillTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                } else if (this._DisBill) { // Disability
                    arrSelectedPaths = this.getView().byId("idMobileBillTable").getSelectedContextPaths();
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData();
                }
                for (index = 0; index < arrSelectedPaths.length; index++) {
                    arrFilteredData = arrData.filter(function (val, ind, res) {
                        return ind == parseInt(arrSelectedPaths[index].slice(1));
                    });
                    arrDeleteRecs.push(arrFilteredData[0]);
                }
                for (indx = 0; indx < arrDeleteRecs.length; indx++) {
                    arrData = arrData.filter(function (val, ind, res) {
                        return val.Billno !== arrDeleteRecs[indx].Billno;
                    });
                }
                oModel.setData(arrData);

                if (this._FuelBill) {
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }

                    object = Object.assign({}, aDeclarData);
                    objects = Object.assign({}, object.Declare);
                    objects[27].declaration = Number(objects[26].declaration) + Number(sTotal);
                    oModelDecl.setData(aDeclarData);
                    this.getView().byId("idbomDeclaration").setModel(oModelDecl, 'DeclarationModel');

                    if ((sCadreType === 'Level95' || sCadreType === 'Level97') || (sCadreType === 'Level2' && sDgmFalg === 'DGM' && aSelectedKey === 'bomDeclare') ||
                        (sCadreType === 'Level2' && sDgmFalg === 'ZM' && aSelectedKey === 'bomDeclare')) {
                        this.getView().byId("idAGMTable").setModel(oModel, 'AGMTabModel');
                        ViewModel.setProperty("/AGMBillTotalAmt", sTotal.toFixed(2));
                    } else {
                        this.getView().byId("idFuelTable").setModel(oModel, 'FuelTabModel');
                        ViewModel.setProperty("/FuelBillTotalAmt", sTotal.toFixed(2));
                    }

                } else if (this._newsPaperBill) {
                    this.getView().byId("idNewsPaperTable").setModel(oModel, 'NewsPaperTabModel');
                    for (index = 0; index < arrData.length; index++) {
                        stotal = stotal + parseFloat(arrData[index].Amount);
                    }
                    ViewModel.setProperty("/NewsTotalAmt", stotal.toFixed(2));
                    sNewsAmt = parseFloat(stotal) - Number(sSalesProc);
                    ViewModel.setProperty("/NetAmountNewaPpr", sNewsAmt.toFixed(2));
                } else if (this._MobileBill) {
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }
                    ViewModel.setProperty("/MobileBillTotalAmt", sTotal.toFixed(2));
                } else if (this._InternetBill) {
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }
                    ViewModel.setProperty("/MobileBillTotalAmt", sTotal.toFixed(2));
                } else if (this._HMEBill) {
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }
                    ViewModel.setProperty("/MobileBillTotalAmt", sTotal.toFixed(2));

                } else if (this._RefBill) { // Refreshment
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }
                    ViewModel.setProperty("/MobileBillTotalAmt", sTotal.toFixed(2));
                } else if (this._DisBill) { // Disability
                    this.getView().byId("idMobileBillTable").setModel(oModel, 'MobileTabModel');
                    for (m = 0; m < arrData.length; m++) {
                        sTotal = parseFloat(sTotal) + parseFloat(arrData[m].Amount);
                    }
                    ViewModel.setProperty("/MobileBillTotalAmt", sTotal.toFixed(2));
                }

            },

            // _onDeleteFuelTabrow: function (oEvt) {
            //     var arrSelectedPaths = this.getView().byId("idFuelTable").getSelectedContextPaths(),
            //         arrData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData(),
            //         oFuelModel = new JSONModel(), index, indx, arrDeleteRecs = [], arrFinalData = [], arrFilteredData = [];
            //     for (index = 0; index < arrSelectedPaths.length; index++) {
            //         arrFilteredData = arrData.filter(function (val, ind, res) {
            //             return ind == parseInt(arrSelectedPaths[index].slice(1));
            //         });
            //         arrDeleteRecs.push(arrFilteredData[0]);
            //     }
            //     for (indx = 0; indx < arrDeleteRecs.length; indx++) {
            //         arrData = arrData.filter(function (val, ind, res) {
            //             return val.Billno !== arrDeleteRecs[indx].Billno;
            //         });
            //     }
            //     oFuelModel.setData(arrData);
            //     this.getView().byId("idFuelTable").setModel(oFuelModel, 'FuelTabModel');
            // },

            _onFuelTabEditPress: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel");
                ViewModel.setProperty("/FuelTabCellEdit", true);
            },

            _onFuelTabAddPress: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    oFuelData = ViewModel.getData();

            },

            _onNewsPaperAmtChange: function (oEvt) {
                var sNewsAmt = oEvt.getSource().getValue(),
                    index, stotal = 0,
                    sNewsAmt = 0,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sSalesProc = ViewModel.getProperty("/NewsSalesProceed"),
                    oVal = oEvt.getSource().getValue(),
                    sProperty,
                    arrData = this.getView().byId("idNewsPaperTable").getModel('NewsPaperTabModel').getData();

                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                }
                for (index = 0; index < arrData.length; index++) {
                    if (parseFloat(arrData[index].Amount)) {
                        stotal = stotal + parseFloat(arrData[index].Amount);
                    }
                }
                //commented due to below change S4DK904282
                // if (stotal == 0 ) {
                //     ViewModel.setProperty("/NewsTotalAmt", stotal.toFixed(2));
                //     sNewsAmt = parseFloat(stotal) - Number(sSalesProc);
                //     ViewModel.setProperty("/NetAmountNewaPpr", sNewsAmt.toFixed(2));
                // }else  if (stotal) {
                //     ViewModel.setProperty("/NewsTotalAmt", stotal.toFixed(2));
                //     sNewsAmt = parseFloat(stotal) - Number(sSalesProc);
                //     ViewModel.setProperty("/NetAmountNewaPpr", sNewsAmt.toFixed(2));
                // } else {
                //     ViewModel.setProperty("/NewsTotalAmt", '');
                //     ViewModel.setProperty("/NetAmountNewaPpr", '');
                // }

                //  S4DK904282

                var aEligibility = ViewModel.getProperty("/Maxpric");

                if (stotal == 0) {
                    ViewModel.setProperty("/NewsTotalAmt", stotal.toFixed(2));
                    //  sNewsAmt = parseFloat(stotal) - Number(sSalesProc);

                    if (parseFloat(stotal) >= parseFloat(aEligibility)) {
                        sNewsAmt = parseFloat(aEligibility) - Number(sSalesProc);
                    }

                    if (parseFloat(stotal) < parseFloat(aEligibility)) {
                        sNewsAmt = parseFloat(stotal) - Number(sSalesProc);
                    }

                    ViewModel.setProperty("/NetAmountNewaPpr", sNewsAmt.toFixed(2));

                } else if (stotal) {
                    ViewModel.setProperty("/NewsTotalAmt", stotal.toFixed(2));

                    if (sSalesProc == "") {
                        ViewModel.setProperty("/NetAmountNewaPpr", '');
                        // return;
                    }

                    if (parseFloat(stotal) >= parseFloat(aEligibility)) {
                        sNewsAmt = parseFloat(aEligibility) - Number(sSalesProc);
                    }

                    if (parseFloat(stotal) < parseFloat(aEligibility)) {
                        sNewsAmt = parseFloat(stotal) - Number(sSalesProc);
                    }

                    ViewModel.setProperty("/NetAmountNewaPpr", sNewsAmt.toFixed(2));

                } else {
                    ViewModel.setProperty("/NewsTotalAmt", '');
                    ViewModel.setProperty("/NetAmountNewaPpr", '');
                }

                if (Number(MobileEligibity) < Number(sNewsAmt)) {
                    this.getView().byId("idSancAmt").setValue(parseFloat(MobileEligibity).toFixed(2));
                } else {
                    this.getView().byId("idSancAmt").setValue(parseFloat(sNewsAmt).toFixed(2));
                }

            },

            _onChangeRate: function (oEvt) {
                var oVal = oEvt.getSource().getValue(),
                    sProperty;

                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    return;
                }
                this._onChangeLitre(oEvt);
            },

            _onChangeLitre: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sSelecetedVehTyp = ViewModel.getProperty("/SelecetedVehTyp"),
                    indx,
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sTotal = 0,
                    oModel = new JSONModel(),
                    arrData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData(),
                    oVal = oEvt.getSource().getValue(),
                    sProperty,
                    Maxpric = ViewModel.getProperty("/Maxpric"),
                    object = {},
                    objects = {},
                    aDeclarData = this.getView().byId("idbomDeclaration").getModel("DeclarationModel").getData();
                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    return;
                }
                for (indx = 0; indx < arrData.length; indx++) {
                    if (arrData[indx].Rate && parseFloat(arrData[indx].Litre)) {
                        if (sSelecetedVehTyp === 'bom2Wheeler') {
                            if (parseFloat(arrData[indx].Litre) <= 40 && parseFloat(arrData[indx].Rate) <= Number(Maxpric)) {
                                arrData[indx].Amount = parseFloat(arrData[indx].Rate) * parseFloat(arrData[indx].Litre);
                            } else if (parseFloat(arrData[indx].Litre) > 40) {
                                sMessage = "For Two wheeler upto 40 Litres can be claimed!";
                                this._MessageBox(sMessage, bCompact);
                                arrData[indx].Litre = '';
                                arrData[indx].Rate = '';
                                return;
                            } else if (parseFloat(arrData[indx].Rate) > Number(Maxpric)) {
                                sMessage = "For Two wheeler upto" + " " + Number(Maxpric) + " " + "Rupees can be claimed!";
                                this._MessageBox(sMessage, bCompact);
                                arrData[indx].Litre = '';
                                arrData[indx].Rate = '';
                                return;
                            }
                        } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                            if (parseFloat(arrData[indx].Litre) <= 60 && parseFloat(arrData[indx].Rate) <= Number(Maxpric)) {
                                arrData[indx].Amount = parseFloat(arrData[indx].Rate) * parseFloat(arrData[indx].Litre);
                            } else if (parseFloat(arrData[indx].Litre) > 60) {
                                sMessage = "For Four wheeler upto 60 Litres can be claimed!";
                                this._MessageBox(sMessage, bCompact);
                                arrData[indx].Litre = '';
                                arrData[indx].Rate = '';
                                return;
                            } else if (parseFloat(arrData[indx].Rate) > Number(Maxpric)) {
                                sMessage = "For Four wheeler upto" + " " + Number(Maxpric) + " " + "Rupees can be claimed!";
                                this._MessageBox(sMessage, bCompact);
                                arrData[indx].Litre = '';
                                arrData[indx].Rate = '';
                                return;
                            }
                        } else {
                            sMessage = "Please select Vehical type!";
                            this._MessageBox(sMessage, bCompact);
                            arrData[indx].Litre = '';
                            arrData[indx].Rate = '';
                            return;
                        }
                        arrData[indx].Amount = (arrData[indx].Amount.toFixed(2)).toString();
                        sTotal = sTotal + parseFloat(arrData[indx].Amount);
                    } else {
                        arrData[indx].Amount = '';
                    }
                }
                ViewModel.setProperty("/FuelBillTotalAmt", (sTotal.toFixed(2)).toString());
                // if (sTotal) {
                object = Object.assign({}, aDeclarData);
                objects = Object.assign({}, object.Declare);
                objects[27].declaration = Number(objects[26].declaration) + Number(sTotal);
                oModel.setData(aDeclarData);
                this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                // }
            },

            _onFuelAmtChange: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    index, stotal = 0,
                    arrData = this.getView().byId("idFuelTable").getModel('FuelTabModel').getData();
                for (index = 0; index < arrData.length; index++) {
                    if (parseFloat(arrData[index].Amount)) {
                        stotal = stotal + parseFloat(arrData[index].Amount);
                    }
                    arrData[index].Amount.toString();
                }
                ViewModel.setProperty("/FuelBillTotalAmt", stotal.toString());
            },

            _onMobileBillValueChange: function (oEvt) {
                var index, sMessage, stotal = 0,
                    ViewModel = this.getView().getModel("ViewModel"),
                    arrData = this.getView().byId("idMobileBillTable").getModel('MobileTabModel').getData(),
                    oVal = oEvt.getSource().getValue(),
                    sProperty;

                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                }

                for (index = 0; index < arrData.length; index++) {
                    if (parseFloat(arrData[index].Amount)) {
                        stotal = stotal + parseFloat(arrData[index].Amount);
                    }
                }
                if (stotal) {
                    // var sMobileEligibilityAmt = ViewModel.getProperty("/MobileEligibilityAmt");
                    // if (stotal <= parseFloat(sMobileEligibilityAmt)) {
                    ViewModel.setProperty("/MobileBillTotalAmt", stotal.toFixed(2));
                    // } else {
                    //     ViewModel.setProperty("/MobileBillTotalAmt", '');
                    //     sMessage = "Claim Amount should not be more than eligibility.";
                    //     this._MessageBox(sMessage);
                    //     return;
                    // }
                } else {
                    ViewModel.setProperty("/MobileBillTotalAmt", '');
                }

                if (Number(MobileEligibity) < Number(oVal)) {
                    this.getView().byId("idSancAmt").setValue(parseFloat(MobileEligibity).toFixed(2));
                } else {
                    this.getView().byId("idSancAmt").setValue(parseFloat(oVal).toFixed(2));
                }

            },

            _onAGMBillValueChange: function (oEvt) {
                var index, stotal = 0,
                    ViewModel = this.getView().getModel("ViewModel"),
                    arrData = this.getView().byId("idAGMTable").getModel('AGMTabModel').getData(),
                    oVal = oEvt.getSource().getValue(),
                    sProperty;

                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                }
                for (index = 0; index < arrData.length; index++) {
                    if (parseFloat(arrData[index].Amount)) {
                        stotal = stotal + parseFloat(arrData[index].Amount);
                    }
                }
                if (stotal) {
                    ViewModel.setProperty("/AGMBillTotalAmt", stotal.toFixed(2));
                } else {
                    ViewModel.setProperty("/AGMBillTotalAmt", '');
                }

            },

            _onFuelDateValidate: function (oEvt) {
                var sDateVal = oEvt.getSource().getValue(),
                    sVal = oEvt.getSource();
                this._onDateValidate(sVal, sDateVal)
            },

            _onNewsPaperDateValidate: function (oEvt) {
                var sDateVal = oEvt.getSource().getValue(),
                    sVal = oEvt.getSource();
                // this._onDateValidate(sVal, sDateVal) //commented for TR S4DK904508 - allowing free selection of dates
            },
            _onMobileDateValidate: function (oEvt) {
                var sDateVal = oEvt.getSource().getValue(),
                    sVal = oEvt.getSource();
                // this._onDateValidate(sVal, sDateVal) //commented for TR S4DK904508 - allowing free selection of dates
            },

            _onDateValidate: function (sVal, pDateVal) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;

                if (parseInt(sMonthYr.split('-')[0]) !== parseInt(pDateVal.split('.')[1]) || parseInt(sMonthYr.split('-')[1]) !== parseInt(pDateVal.split('.')[2])) {
                    MessageBox.warning(
                        "Please select the correct Month and Year as per above selection!", {
                            styleClass: bCompact ? "sapUiSizeCompact" : "",
                            onClose: function (sAction) {
                                sVal.setValue('');
                            }
                        }
                    );
                }
            },

            _onSalesProcedEntered: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    stotal = ViewModel.getProperty("/NewsTotalAmt"),
                    sSalesProc = oEvt.getSource().getValue(),
                    oVal = oEvt.getSource().getValue(),
                    sProperty,
                    stotal = stotal == "" ? 0 : stotal; //S4DK904282


                // sNewsAmt = parseFloat(stotal) - Number(sSalesProc);    //commented due to below change   S4DK904282                

                //end
                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    // ViewModel.setProperty("/NewsTotalAmt", '');
                    ViewModel.setProperty("/NetAmountNewaPpr", '');
                    return;
                }
                //S4DK904282

                var aNewsSalesProceed = ViewModel.getProperty("/NewsSalesProceed");
                var aEligibility = ViewModel.getProperty("/Maxpric");
                var aFinalNetAmount = 0;

                if (sSalesProc == "") {
                    ViewModel.setProperty("/NetAmountNewaPpr", '');
                    return;
                }

                if (parseFloat(stotal) >= parseFloat(aEligibility)) {
                    aFinalNetAmount = parseFloat(aEligibility) - Number(aNewsSalesProceed);
                }

                if (parseFloat(stotal) < parseFloat(aEligibility)) {
                    aFinalNetAmount = parseFloat(stotal) - Number(aNewsSalesProceed);
                }

                ViewModel.setProperty("/NetAmountNewaPpr", aFinalNetAmount.toFixed(2));

                if (Number(MobileEligibity) < Number(aFinalNetAmount)) {
                    this.getView().byId("idSancAmt").setValue(parseFloat(MobileEligibity).toFixed(2));
                } else {
                    this.getView().byId("idSancAmt").setValue(parseFloat(aFinalNetAmount).toFixed(2));
                }
            },

            _onClaimTypeCadre0to4Reimb: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", true);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", true);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                // ViewModel.setProperty("/FuelTable", true); //commented for TR S4DK901746
                ViewModel.setProperty("/FuelTable", false); //added for TR S4DK901746
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", true);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/BomDeclaration", false);
                // ViewModel.setProperty("/LeavesAvailVal", ''); //commented for TR S4DK901746
                ViewModel.setProperty("/LeavesAvailVal", '0'); //added for TR S4DK901746
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/MonthYearVisible", true);

                // ViewModel.setProperty("/TypeOfClaim", true); //commented for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim", false); //added for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", true); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelLevel0to4Visible", true); //Added for TR S4DK901746
                ViewModel.setProperty("/RupeesFuelLevel0to4Visible", false);
                ViewModel.setProperty("/AmountFuelLevel0to4Visible", false);
                ViewModel.setProperty("/Litres_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/Rate_FuelLevel0to4Visible", true); //Added for TR S4DK901963
                ViewModel.setProperty("/Rate_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/Amount_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", true); //Added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", false); //Added for TR S4DK901746
                // sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt"); //commented for TR S4DK901746
                sText = this.getResourceBundle().getText("FuelLevel0to4_Declaration"); //added for TR S4DK901746
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);

                //Begin of addition of code for TR S4DK901963
                if (ViewModel.getProperty("/CadreType") == "Level1") {
                    var sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                        sSelectedReimType = ViewModel.getProperty("/SelectedReimType");
                    if (sSelectedReimType == "bomReimb" && Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                        ViewModel.setProperty("/FuelLevel1JultoOctVisible", true);
                        ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                        ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", true);
                    }
                }
                //End of addition of code for TR S4DK901963
            },

            _onClaimTypeCadre0to4ReimbEV: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", true);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", true);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                // ViewModel.setProperty("/FuelTable", true); //commented for TR S4DK901746
                ViewModel.setProperty("/FuelTable", false); //added for TR S4DK901746
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", true);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/BomDeclaration", false);
                // ViewModel.setProperty("/LeavesAvailVal", ''); //commented for TR S4DK901746
                ViewModel.setProperty("/LeavesAvailVal", '0'); //added for TR S4DK901746
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/MonthYearVisible", true);

                // ViewModel.setProperty("/TypeOfClaim", true); //commented for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim", false); //added for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", true);
                ViewModel.setProperty("/FuelLevel0to4Visible", false); //Added for TR S4DK901746
                ViewModel.setProperty("/RupeesFuelLevel0to4Visible", true);
                ViewModel.setProperty("/AmountFuelLevel0to4Visible", true);
                ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false); //Added for TR S4DK901963
                ViewModel.setProperty("/Litres_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/Rate_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/Amount_FuelLevel0to4", ''); //Added for TR S4DK902408
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", true); //Added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", false); //Added for TR S4DK901746
                // sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt"); //commented for TR S4DK901746
                sText = this.getResourceBundle().getText("FuelLevel0to4_Declaration"); //added for TR S4DK901746
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);

                //Begin of addition of code for TR S4DK901963
                if (ViewModel.getProperty("/CadreType") == "Level1") {
                    var sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                        sSelectedReimType = ViewModel.getProperty("/SelectedReimType");
                    if (sSelectedReimType == "bomReimb" && Number(sMonthYr.split('-')[1]) === 2021 && Number(sMonthYr.split('-')[0]) < 11) {
                        ViewModel.setProperty("/FuelLevel1JultoOctVisible", true);
                        ViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                        ViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", true);
                    }
                }
                //End of addition of code for TR S4DK901963
            },

            _onClaimTypeCadre1to4NewsPaperReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    sText, sMessage,
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sNewsElig = ViewModel.getProperty("/Maxpric"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey(),
                    CadreType = ViewModel.getProperty("/CadreType");

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    var ViewModel = this.getView().getModel("ViewModel");
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", true);
                    ViewModel.setProperty("/TyDisable", false);
                    ViewModel.setProperty("/NewsPaperTab", true);
                    ViewModel.setProperty("/ClaimHistoryTab", false)
                    ViewModel.setProperty("/NewsPaperTabSaleProced", true);
                    ViewModel.setProperty("/DeclareCheckbx", true);
                    ViewModel.setProperty("/MobilePortedVisible", false);
                    ViewModel.setProperty("/ClaimAmount", false);
                    ViewModel.setProperty("/MobileNoVisible", false);
                    ViewModel.setProperty("/SanctionedAmt", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);


                    ViewModel.setProperty("/LeavesAvailed", false);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", false);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    ViewModel.setProperty("/MobileEligibilityAmt", sNewsElig.trim());

                }

                if (CadreType === 'Level98') {
                    ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                } else {
                    ViewModel.setProperty("/NewsPaperTabSaleProced", true);
                }

                sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);
            },

            _onClaimTypeCadre1to4NewsPaperDeclar: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/ClaimAmount", true);
                sText = this.getResourceBundle().getText("NewsDECDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);
            },

            _onClaimTypeCadre1to4InternetBillReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sText, sMessage,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", true);
                    ViewModel.setProperty("/TyDisable", false);
                    ViewModel.setProperty("/MobileBillTab", true);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MobilePortedVisible", false);
                    ViewModel.setProperty("/MobileNoVisible", false);
                    ViewModel.setProperty("/SanctionedAmt", true);
                    ViewModel.setProperty("/PMerobileNoVisible", false);

                    ViewModel.setProperty("/EligibilityVisible", true);

                    ViewModel.setProperty("/DeclareCheckbx", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);

                    ViewModel.setProperty("/LeavesAvailed", false);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", false);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    // sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt"); //commented for TR S4DK901834
                    sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt1"); //added for TR S4DK901834
                    ViewModel.setProperty("/DeclareText", sText);
                }

            },
            _onClaimTypeCadre1to4HMEBillReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sText, sMessage,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", true);
                    ViewModel.setProperty("/TyDisable", false);
                    ViewModel.setProperty("/MobileBillTab", false);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MobilePortedVisible", false);
                    ViewModel.setProperty("/MobileNoVisible", false);
                    ViewModel.setProperty("/SanctionedAmt", true);
                    ViewModel.setProperty("/PMerobileNoVisible", false);

                    ViewModel.setProperty("/EligibilityVisible", true);
                    ViewModel.setProperty("/ClaimAmount", true);

                    ViewModel.setProperty("/DeclareCheckbx", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);

                    ViewModel.setProperty("/LeavesAvailed", false);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", false);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    // sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt"); //commented for TR S4DK901834
                    sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt1"); //added for TR S4DK901834
                    ViewModel.setProperty("/DeclareText", sText);
                }

            },
            _onClaimTypeCadre1to4RefBillReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sText, sMessage,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", true);
                    ViewModel.setProperty("/TyDisable", false);
                    ViewModel.setProperty("/MobileBillTab", false);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MobilePortedVisible", false);
                    ViewModel.setProperty("/MobileNoVisible", false);
                    ViewModel.setProperty("/SanctionedAmt", true);
                    ViewModel.setProperty("/PMerobileNoVisible", false);

                    ViewModel.setProperty("/EligibilityVisible", true);
                    ViewModel.setProperty("/ClaimAmount", true);

                    ViewModel.setProperty("/DeclareCheckbx", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);

                    ViewModel.setProperty("/LeavesAvailed", false);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", false);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    // sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt"); //commented for TR S4DK901834
                    sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt1"); //added for TR S4DK901834
                    ViewModel.setProperty("/DeclareText", sText);
                }
            },
            _onClaimTypeCadre1to4DisBillReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sText, sMessage,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", false);
                    ViewModel.setProperty("/TyDisable", true);
                    ViewModel.setProperty("/MobileBillTab", false);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MobilePortedVisible", false);
                    ViewModel.setProperty("/MobileNoVisible", false);
                    ViewModel.setProperty("/SanctionedAmt", true);
                    ViewModel.setProperty("/PMerobileNoVisible", false);

                    ViewModel.setProperty("/EligibilityVisible", true);
                    ViewModel.setProperty("/ClaimAmount", true);

                    ViewModel.setProperty("/DeclareCheckbx", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);

                    ViewModel.setProperty("/LeavesAvailed", true);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", true);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    // sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt"); //commented for TR S4DK901834
                    sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt1"); //added for TR S4DK901834
                    ViewModel.setProperty("/DeclareText", sText);
                }
            },

            _onClaimTypeCadre1to4MobileBillReimb: function (pClaimforPersn) {
                var sRefNoValue = this.getView().getModel('ViewModel').getProperty("/RefNoValue"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    ViewModel = this.getView().getModel("ViewModel"),
                    sText, sMessage,
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    sClaimforPersn = this.getView().byId("bomClaimforPerson").getSelectedKey();

                if (sClaimforPersn === 'Others' && !sRefNoValue) {
                    sMessage = "Please enter the Employe ID!";
                    this._MessageBoxReimType(sMessage, bCompact);

                } else if (sClaimforPersn === 'Others' && !sMonthYr) {
                    sMessage = "Please Select Month-Year!";
                    this._MessageBoxReimType(sMessage, bCompact);
                } else {
                    ViewModel.setProperty("/bomClaimHeader", true);
                    ViewModel.setProperty("/bomClaimItem", true);
                    ViewModel.setProperty("/DateRangeSelct", true);
                    ViewModel.setProperty("/Scale", true);
                    ViewModel.setProperty("/TyDisable", false);
                    ViewModel.setProperty("/MobileBillTab", true);
                    ViewModel.setProperty("/ClaimHistoryTab", false);
                    ViewModel.setProperty("/MobilePortedVisible", true);
                    ViewModel.setProperty("/MobileNoVisible", true);
                    ViewModel.setProperty("/SanctionedAmt", true);
                    ViewModel.setProperty("/PMerobileNoVisible", true);
                    ViewModel.setProperty("/DeclareCheckbx", true);

                    ViewModel.setProperty("/MonthYearVisible", true);
                    ViewModel.setProperty("/TypeOfClaim", true);

                    ViewModel.setProperty("/LeavesAvailed", false);
                    ViewModel.setProperty("/RegNo", false);
                    ViewModel.setProperty("/DaysCalculation", false);
                    ViewModel.setProperty("/FuelType", false);
                    ViewModel.setProperty("/ElgbleLitresperCadre", false);
                    ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                    ViewModel.setProperty("/FuleExpenseIncured", false);
                    ViewModel.setProperty("/FuelTable", false);
                    ViewModel.setProperty("/AGMTab", false);
                    ViewModel.setProperty("/VehicleType", false);
                    ViewModel.setProperty("/TotalNoDaysConsidered", false);
                    ViewModel.setProperty("/ExpensedperDay", false);
                    ViewModel.setProperty("/DaysVehNotUsed", false);

                    ViewModel.setProperty("/LDMRole", false);
                    ViewModel.setProperty("/DriverName", false);
                    ViewModel.setProperty("/DriverCategory", false);
                    ViewModel.setProperty("/vehpurscme", false);
                    ViewModel.setProperty("/DriverStrtDate", false);

                    // sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt"); //commented for TR S4DK901834
                    sText = this.getResourceBundle().getText("MobileREIMDecalrationstatemnt1"); //added for TR S4DK901834
                    ViewModel.setProperty("/DeclareText", sText);
                }
            },

            _onClaimTypeCadre1to4MobileBillDeclar: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel");
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/MobilePortedVisible", true);
                ViewModel.setProperty("/MobileNoVisible", true);
                ViewModel.setProperty("/SanctionedAmt", true);
                ViewModel.setProperty("/PMerobileNoVisible", true);
                ViewModel.setProperty("/DeclareCheckbx", true);
            },

            _onClaimTypeCadre0to4DeclarEV: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText,
                    eligbltyDeclre = ViewModel.getProperty("/ElgbleLitreValDeclare");
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", false);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuelType", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/FuleExpenseIncured", true);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", false);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LeavesAvailVal", ''); //commented for TR S4DK901746
                // ViewModel.setProperty("/LeavesAvailVal", '0'); //added for TR S4DK901746
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                // ViewModel.setProperty("/TypeOfClaim", true); //commented for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim", false); //added for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", true); //added for TR S4DK901746
                ViewModel.setProperty("/ElgbleLitreVal", eligbltyDeclre);
                ViewModel.setProperty("/FinalEligbly", eligbltyDeclre);
                // sText = this.getResourceBundle().getText("FuelDECDecalrationstatemnt"); //commented for TR S4DK901746
                sText = this.getResourceBundle().getText("FuelLevel0to4_Declaration"); //added for TR S4DK901746
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();

            },

            _onClaimTypeCadre0to4Declar: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText,
                    eligbltyDeclre = ViewModel.getProperty("/ElgbleLitreValDeclare");
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", false);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuelType", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/FuleExpenseIncured", true);
                ViewModel.setProperty("/SanctionedAmt", true);
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", false);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LeavesAvailVal", ''); //commented for TR S4DK901746
                // ViewModel.setProperty("/LeavesAvailVal", '0'); //added for TR S4DK901746
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                // ViewModel.setProperty("/TypeOfClaim", true); //commented for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim", false); //added for TR S4DK901746
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", true); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/ElgbleLitreVal", eligbltyDeclre);
                ViewModel.setProperty("/FinalEligbly", eligbltyDeclre);
                // sText = this.getResourceBundle().getText("FuelDECDecalrationstatemnt"); //commented for TR S4DK901746
                sText = this.getResourceBundle().getText("FuelLevel0to4_Declaration"); //added for TR S4DK901746
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();

            },

            _onClaimTypeCadreExecReimb: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;

                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", true);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", true);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                ViewModel.setProperty("/FuelTable", true);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", true);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LDMRole", true);
                ViewModel.setProperty("/DriverName", true);
                ViewModel.setProperty("/DriverCategory", true);
                ViewModel.setProperty("/vehpurscme", true);
                ViewModel.setProperty("/DriverStrtDate", true);
                ViewModel.setProperty("/BomDeclaration", true);
                ViewModel.setProperty("/ClaimAmount", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                // ViewModel.setProperty("/LeavesAvailVal", '');
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/TotalNoDaysConsidered", false);
                ViewModel.setProperty("/ExpensedperDay", false);
                ViewModel.setProperty("/DaysVehNotUsed", false);
                ViewModel.setProperty("/TotalNoDaysConsidered", false);
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);

                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/TypeOfClaim", true);


                sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();
            },

            _onClaimTypeCadreExecReimbEV: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;

                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", true);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", true);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                ViewModel.setProperty("/FuelTable", true);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", true);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LDMRole", true);
                ViewModel.setProperty("/DriverName", true);
                ViewModel.setProperty("/DriverCategory", true);
                ViewModel.setProperty("/vehpurscme", true);
                ViewModel.setProperty("/DriverStrtDate", true);
                ViewModel.setProperty("/BomDeclaration", true);
                ViewModel.setProperty("/ClaimAmount", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                // ViewModel.setProperty("/LeavesAvailVal", '');
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/TotalNoDaysConsidered", false);
                ViewModel.setProperty("/ExpensedperDay", false);
                ViewModel.setProperty("/DaysVehNotUsed", false);
                ViewModel.setProperty("/TotalNoDaysConsidered", false);
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);

                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/TypeOfClaim", true);


                sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();
            },


            _onClaimTypeCadreExecDeclar: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", false);
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", false);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", false);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LDMRole", false);
                ViewModel.setProperty("/DriverName", false);
                ViewModel.setProperty("/DriverCategory", false);
                ViewModel.setProperty("/vehpurscme", false);
                ViewModel.setProperty("/DriverStrtDate", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/ClaimAmount", true);
                // ViewModel.setProperty("/LeavesAvailVal", '');
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);

                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/TypeOfClaim", true);

                ViewModel.setProperty("/ExpensedperDay", false);
                ViewModel.setProperty("/DaysVehNotUsed", false);
                ViewModel.setProperty("/TotalNoDaysConsidered", false);

                sText = this.getResourceBundle().getText("FuelDECDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/EligibilityVisible", false);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();
            },

            _onAgmORDgmOwningVehReim: function () {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText,
                    ElgbleReim = ViewModel.getProperty("/ElgbleLitreValReim"),
                    sNoDays = ViewModel.getProperty("/DaysCalcVal"),
                    sResult,
                    sDgmFlag = ViewModel.getProperty("/DgmFlag");

                this._onCommanFieldsVisiblitiy();
                ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuleExpenseIncured", true);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/ElgbleLitreVal", ElgbleReim);
                ViewModel.setProperty("/FinalEligbly", ElgbleReim);
                ViewModel.setProperty("/AGMTab", false);
                sText = this.getResourceBundle().getText("NewsREIMDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);

                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                this._onDaysforCalculation();
                this._onLeavesAvailChange();

            },

            _onAgmORDgmOwningVehDeclar: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText,
                    ElgbleDeclr = ViewModel.getProperty("/ElgbleLitreValDeclare"),
                    sNoDays = ViewModel.getProperty("/DaysCalcVal"),
                    sResult,
                    sDgmFlag = ViewModel.getProperty("/DgmFlag");

                this._onCommanFieldsVisiblitiy();
                ViewModel.setProperty("/LeavesAvailVal", this.leaveDtls);
                ViewModel.setProperty("/DaysCalculation", false);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", true);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", true);
                ViewModel.setProperty("/ElgbleLitreVal", ElgbleDeclr);

                sResult = (parseFloat(ElgbleDeclr) * parseFloat(sNoDays));
                // if (parseFloat(sResult) > 18000 && sDgmFlag === 'AGM') { //S4DK906399
                //     sResult = '18000';
                // }

                this._onDaysforCalculation();
                this._onLeavesAvailChange();

                //S4DK905236 last day
                if (ViewModel.getProperty("/LeavesAvailVal")) {
                    ViewModel.setProperty("/FinalEligbly", (parseFloat(sResult).toFixed(2)));
                }
                //end

                ViewModel.setProperty("/AGMTab", true);
                sText = this.getResourceBundle().getText("FuelDECDecalrationstatemnt");
                ViewModel.setProperty("/DeclareText", sText);
            },

            _onAgmORDgmNOTOwningVehDeclar: function (oEvt) {
                this._onAgmORDgmOwningVehDeclar();
            },

            _onCommanFieldsVisiblitiy: function () {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sText;
                ViewModel.setProperty("/bomClaimHeader", true);
                ViewModel.setProperty("/bomClaimItem", true);
                ViewModel.setProperty("/DateRangeSelct", true);
                ViewModel.setProperty("/Scale", true);
                ViewModel.setProperty("/TyDisable", false);
                ViewModel.setProperty("/LeavesAvailed", true);
                ViewModel.setProperty("/RegNo", false);
                // ViewModel.setProperty("/DaysCalculation", true);
                ViewModel.setProperty("/FuelType", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", false);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                // ViewModel.setProperty("/FuleExpenseIncured", true);
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/ClaimHistoryTab", false)
                ViewModel.setProperty("/VehicleType", false);
                ViewModel.setProperty("/DeclareCheckbx", true);
                ViewModel.setProperty("/LDMRole", false);
                ViewModel.setProperty("/DriverName", false);
                ViewModel.setProperty("/DriverCategory", false);
                ViewModel.setProperty("/vehpurscme", false);
                ViewModel.setProperty("/DriverStrtDate", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/ClaimAmount", false);
                ViewModel.setProperty("/LeavesAvailVal", '');
                ViewModel.setProperty("/MobilePortedVisible", false);
                ViewModel.setProperty("/MobileNoVisible", false);
                ViewModel.setProperty("/SanctionedAmt", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/TypeOfClaim", true);
                ViewModel.setProperty("/EligibilityVisible", false);

            },

            _onPetrolReimPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = true;
                this._HMEBill = false;
                this._InternetBill = false;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/FuelReimButnType", 'Emphasized');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');

                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // if (this.getView().byId("bomClaimTypeId").getItems().length < 2) {
                //     this.getView().byId("bomClaimTypeId").addItem(claimTypeItems[1]);
                // }

                // ViewModel.setProperty("/OthersSegButn", false); //commented for TR S4DK901746
                ViewModel.setProperty("/OthersSegButn", true); //added for TR S4DK901746
                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/CheckBoxDeclar", false);
                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/MonthYearVisible", true);

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else {
                    //S4DK903853
                    //     oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, date.getDate()));
                    //   oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                    ViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            _onEVReimPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = false;
                this._HMEBill = false;
                this._InternetBill = false;
                this._EVBill = true;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Emphasized');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');

                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');


                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/CheckBoxDeclar", false);
                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/MonthYearVisible", true);

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                // if (date.getFullYear() === 2021) {
                //     ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                //     ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                // } else {

                //     ViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, "01"));
                //     ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                // }
                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else if (date.getFullYear() === 2022) {
                    if ((date.getMonth() - 1) < '08') {
                        var diffMonths = '08';
                    } else {
                        diffMonths = date.getMonth() - 1;
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date('2022', '08', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), diffMonths, date.getDate()));
                } else {
                    var diffMonth = date.getMonth() - 6;
                    var diffMinMonth, diffMinYear;
                    if (diffMonth == '-6') {
                        diffMinMonth = '08';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-5') {
                        diffMinMonth = '08';
                        diffMinYear = date.getFullYear() - 1;
                    } else {
                        diffMinMonth = date.getMonth() - 6;
                        diffMinYear = date.getFullYear();
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date(diffMinYear, diffMinMonth, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            _onNewsPaperReimPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    claimTypeItems = ViewModel.getProperty("/ClaimItems");

                this._newsPaperBill = true;
                this._MobileBill = false;
                this._FuelBill = false;
                this._InternetBill = false;
                this._HMEBill = false;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Emphasized');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');

                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);

                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                //Fuel Reimbusement claim type fields are made hidden when --
                //--Newspaper Reimbrsmnt type selected.
                ViewModel.setProperty("/LeavesAvailed", false);
                ViewModel.setProperty("/RegNo", false);
                ViewModel.setProperty("/DaysCalculation", false);
                ViewModel.setProperty("/FuelType", false);
                ViewModel.setProperty("/ElgbleLitresperCadre", false);
                ViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                ViewModel.setProperty("/FuleExpenseIncured", false);
                // ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/VehicleType", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();

                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else {
                    //S4DK903853
                    //     oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, date.getDate()));
                    //   oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                    ViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            _onMobileBillReimPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),

                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = true;
                this._FuelBill = false;
                this._InternetBill = false;
                this._HMEBill = false;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Emphasized');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');

                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);

                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();

                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else {
                    //S4DK903853
                    //     oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, date.getDate()));
                    //   oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                    ViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            _onInternetBillReimPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),

                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = false;
                this._InternetBill = true;
                this._HMEBill = false;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Emphasized');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);

                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else if (date.getFullYear() === 2022) {
                    if ((date.getMonth() - 1) < '08') {
                        var diffMonths = '08';
                    } else {
                        diffMonths = date.getMonth() - 1;
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date('2022', '08', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), diffMonths, date.getDate()));
                } else {
                    var diffMonth = date.getMonth() - 6;
                    var diffMinMonth, diffMinYear;
                    if (diffMonth == '-6') {
                        diffMinMonth = '08';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-5') {
                        diffMinMonth = '08';
                        diffMinYear = date.getFullYear() - 1;
                    } else {
                        diffMinMonth = date.getMonth() - 6;
                        diffMinYear = date.getFullYear();
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date(diffMinYear, diffMinMonth, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }


                //     oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, date.getDate()));
                //   oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                //     var intMonth = date.getMonth();
                //     var intYear = date.getFullYear();
                //     var currMinMonth, currMaxMonth, currYear;
                //    if (intMonth == '9' && intYear == '2022') {
                //         currMinMonth = intMonth - 1;
                //         currMaxMonth = intMonth - 1;
                //         currYear = intYear;
                //     } else if (intMonth == '10' && intYear == '2022') {
                //         currMinMonth = intMonth - 2;
                //         currMaxMonth = intMonth - 1;
                //         currYear = intYear;
                //     } else if (intMonth == '11' && intYear == '2022') {
                //         currMinMonth = intMonth - 3;
                //         currMaxMonth = intMonth - 1;
                //         currYear = intYear;
                //     } else if (intMonth == '0' && intYear == '2023') {
                //         currMaxMonth = 11;
                //     } else if (intMonth == '1' && intYear == '2023') {
                //         currMaxMonth = 0;
                //     } else if (intMonth == '2' && intYear == '2023') {
                //         currMaxMonth = 1;
                //     }
                //     if (intYear = '2022') {
                //         ViewModel.setProperty("/minDateMonthYr", new Date(currYear, currMinMonth, "01"));
                //         ViewModel.setProperty("/maxDateMonthYr", new Date(currYear, currMaxMonth, "01"));
                //     } else if (intYear = '2023') {
                //         ViewModel.setProperty("/minDateMonthYr", new Date(2022, 9, "01"));
                //         ViewModel.setProperty("/maxDateMonthYr", new Date(intYear, currMaxMonth, "01"));
                //     }

                //}
            },

            _onHMEPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),

                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = false;
                this._InternetBill = false;
                this._HMEBill = true;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = false;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Emphasized');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Transparent');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);

                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else if (date.getFullYear() === 2022) {
                    if ((date.getMonth() - 1) < '08') {
                        var diffMonths = '08';
                    } else {
                        diffMonths = date.getMonth() - 1;
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date('2022', '08', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), diffMonths, date.getDate()));
                } else {
                    var diffMonth = date.getMonth() - 3;
                    var diffMinMonth, diffMinYear;
                    if (diffMonth == '-3') {
                        diffMinMonth = '09';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-2') {
                        diffMinMonth = '10';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-1') {
                        diffMinMonth = '11';
                        diffMinYear = date.getFullYear() - 1;
                    } else {
                        diffMinMonth = date.getMonth() - 3;
                        diffMinYear = date.getFullYear();
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date(diffMinYear, diffMinMonth, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            // Refreshment Date Validation and Visibility of fields  
            _onRefPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),

                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = false;
                this._InternetBill = false;
                this._HMEBill = false;
                this._EVBill = false;
                this._RefBill = true;
                this._DisBill = false;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Emphasized');
                ViewModel.setProperty("/DisButnType", 'Transparent');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);

                // ViewModel.setProperty("/Position", true);

                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else if (date.getFullYear() === 2022) {
                    if ((date.getMonth() - 1) < '08') {
                        var diffMonths = '08';
                    } else {
                        diffMonths = date.getMonth() - 1;
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date('2022', '08', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), diffMonths, date.getDate()));
                } else {
                    var diffMonth = date.getMonth() - 3; // 3months
                    // var diffMonth = date.getMonth() - 2;
                    var diffMinMonth, diffMinYear;
                    if (diffMonth == '-3') {
                        diffMinMonth = '09';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-2') {
                        diffMinMonth = '10';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-1') {
                        diffMinMonth = '11';
                        diffMinYear = date.getFullYear() - 1;
                    } else {
                        diffMinMonth = date.getMonth() - 3; // 3months
                        // diffMinMonth = date.getMonth() - 2;
                        diffMinYear = date.getFullYear();
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date(diffMinYear, diffMinMonth, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            // Disability Date Validation and Visibility of field
            _onDisPressData: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),

                    claimTypeItems = ViewModel.getProperty("/ClaimItems");
                this._newsPaperBill = false;
                this._MobileBill = false;
                this._FuelBill = false;
                this._InternetBill = false;
                this._HMEBill = false;
                this._EVBill = false;
                this._RefBill = false;
                this._DisBill = true;

                ViewModel.setProperty("/TypeOfClaim", false);
                ViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                ViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                ViewModel.setProperty("/FuelReimButnType", 'Transparent');
                ViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                ViewModel.setProperty("/MobileReimButnType", 'Transparent');
                ViewModel.setProperty("/InternetReimButnType", 'Transparent');
                ViewModel.setProperty("/HMEButnType", 'Transparent');
                ViewModel.setProperty("/EVehButnType", 'Transparent');
                ViewModel.setProperty("/ERefButnType", 'Transparent');
                ViewModel.setProperty("/DisButnType", 'Emphasized'); // disability
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');

                // this.getView().byId("bomClaimTypeId").removeItem(claimTypeItems[1]);

                ViewModel.setProperty("/OthersSegButn", true);
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/ClaimforPerson", true);
                ViewModel.setProperty("/bomClaimHeader", false);
                ViewModel.setProperty("/bomClaimItem", false);
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/FuelTable", false);
                ViewModel.setProperty("/AGMTab", false);
                ViewModel.setProperty("/NewsPaperTab", false);
                ViewModel.setProperty("/NewsPaperTabSaleProced", false);
                ViewModel.setProperty("/MobileBillTab", false);
                ViewModel.setProperty("/ClaimHistoryTab", false);
                ViewModel.setProperty("/BomDeclaration", false);
                ViewModel.setProperty("/RefNo", false);
                ViewModel.setProperty("/DeclareCheckbx", false);
                ViewModel.setProperty("/CheckBoxDeclar", false);


                ViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                ViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                ViewModel.setProperty("/RefNoothersHistorySelected", false);
                ViewModel.setProperty("/MonthYearVisible", true);
                ViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false); //added for TR S4DK901746
                ViewModel.setProperty("/SubmitBtnVisible", true); //added for TR S4DK901746

                this._clearDatafields();
                this._cleanupDrivers();
                var date = new Date();

                if (date.getFullYear() === 2021) {
                    ViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else if (date.getFullYear() === 2022) {
                    if ((date.getMonth() - 1) < '08') {
                        var diffMonths = '08';
                    } else {
                        diffMonths = date.getMonth() - 1;
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date('2022', '08', '01'));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), diffMonths, date.getDate()));
                } else {
                    var diffMonth = date.getMonth() - 3; // 3months
                    // var diffMonth = date.getMonth() - 2;
                    var diffMinMonth, diffMinYear;
                    if (diffMonth == '-3') {
                        diffMinMonth = '09';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-2') {
                        diffMinMonth = '10';
                        diffMinYear = date.getFullYear() - 1;
                    } else if (diffMonth == '-1') {
                        diffMinMonth = '11';
                        diffMinYear = date.getFullYear() - 1;
                    } else {
                        diffMinMonth = date.getMonth() - 3; // 3months
                        // diffMinMonth = date.getMonth() - 2;
                        diffMinYear = date.getFullYear();
                    }
                    ViewModel.setProperty("/minDateMonthYr", new Date(diffMinYear, diffMinMonth, "01"));
                    ViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                }
            },

            _onInitAppData: function (oEvt) {

                var oModel = new JSONModel(),
                    oAppModel = this.getOwnerComponent().getModel();
                var jsonUrl = jQuery.sap.getModulePath("zbreimrequest.model", "/reimbursement.json");
                oModel.loadData(jsonUrl, "", false);
                this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');

                var oViewModel = new JSONModel();

                this.getView().setModel(oViewModel, 'ViewModel');
                oViewModel.setProperty("/TypeOfClaim", false);
                oViewModel.setProperty("/TypeOfClaim_FuelLevel0to4", false); //added for TR S4DK901746
                oViewModel.setProperty("/EVTypeOfClaim_FuelLevel0to4", false);
                oViewModel.setProperty("/ClaimforPerson", false);
                oViewModel.setProperty("/bomClaimHeader", false);
                oViewModel.setProperty("/bomClaimItem", false);
                oViewModel.setProperty("/FuelTable", false);
                oViewModel.setProperty("/AGMTab", false);
                oViewModel.setProperty("/NewsPaperTab", false);
                oViewModel.setProperty("/MobileBillTab", false);
                oViewModel.setProperty("/BomDeclaration", false);
                oViewModel.setProperty("/Amount", false);
                oViewModel.setProperty("/DateOfRemit", false);
                oViewModel.setProperty("/RefNo", false);
                oViewModel.setProperty("/DeclareCheckbx", false);
                oViewModel.setProperty("/LDMRole", false);
                oViewModel.setProperty("/DaysCalculation", false);
                oViewModel.setProperty("/TotalClaim", false);
                oViewModel.setProperty("/ElgbleLitres", false);
                oViewModel.setProperty("/DriverName", false);
                oViewModel.setProperty("/ClaimAmount", false);
                oViewModel.setProperty("/ExpensedperDay", false);
                oViewModel.setProperty("/MobileNoVisible", false);
                oViewModel.setProperty("/SanctionedAmt", false);
                oViewModel.setProperty("/MobilePortedVisible", false);
                oViewModel.setProperty("/PMerobileNoVisible", false);
                oViewModel.setProperty("/DriverCategory", false);
                oViewModel.setProperty("/vehpurscme", false);
                oViewModel.setProperty("/DriverStrtDate", false);
                oViewModel.setProperty("/DaysVehNotUsed", false);
                oViewModel.setProperty("/DeclareCheckbx", false);
                oViewModel.setProperty("/ElgbleLitrestakeLeave", false);
                oViewModel.setProperty("/FuelType", false);
                oViewModel.setProperty("/ElgbleLitresperCadre", false);
                oViewModel.setProperty("/DateRangeSelct", false);
                oViewModel.setProperty("/Scale", false);
                oViewModel.setProperty("/TyDisable", false);
                oViewModel.setProperty("/LeavesAvailed", false);
                oViewModel.setProperty("/RegNo", false);
                oViewModel.setProperty("/FuleExpenseIncured", false);
                oViewModel.setProperty("/VehicleType", false);
                oViewModel.setProperty("/Branch1", false);
                oViewModel.setProperty("/S.No", false);
                oViewModel.setProperty("/BillNo", false);
                oViewModel.setProperty("/NewsPaperName", false);
                oViewModel.setProperty("/ClaimAmount", false);
                oViewModel.setProperty("/Total", false);
                oViewModel.setProperty("/FuelTabCellEdit", false);
                oViewModel.setProperty("/NewsPaperTabCellEdit", false);
                oViewModel.setProperty("/MobileBillTabCellEdit", false);
                oViewModel.setProperty("/ClaimHistoryTab", false);
                oViewModel.setProperty("/RefNoothersHistorySelected", false);
                oViewModel.setProperty("/FuelReimButnType", 'Transparent');
                oViewModel.setProperty("/NewsPaperReimButnType", 'Transparent');
                oViewModel.setProperty("/MobileReimButnType", 'Transparent');
                oViewModel.setProperty("/InternetReimButnType", 'Transparent');
                oViewModel.setProperty("/HMEButnType", 'Transparent');
                oViewModel.setProperty("/ERefButnType", 'Transparent');
                oViewModel.setProperty("/DisButnType", 'Transparent');
                oViewModel.setProperty("/EVehButnType", 'Transparent');
                oViewModel.setProperty("/OthersSegButn", true);
                oViewModel.setProperty("/ClaimforPersonSlectedKey", 'Self');
                oViewModel.setProperty("/MonthYearVal", '');
                oViewModel.setProperty("/ScaleEnable", false);
                oViewModel.setProperty("/MobileNoEnable", false);
                oViewModel.setProperty("/MobilePortEnable", false);
                oViewModel.setProperty("/NewsPaperTabSaleProced", false);
                oViewModel.setProperty("/ClaimTypeSelected", 'CreateNew');
                oViewModel.setProperty("/MonthYearVisible", true);
                oViewModel.setProperty("/CheckBoxDeclar", false);
                oViewModel.setProperty("/ReqIdVisible", true);
                oViewModel.setProperty("/SubmitBtnVisible", true);

                //Begin of addition of code for TR S4DK901746
                oViewModel.setProperty("/FuelLevel0to4Visible", false);
                oViewModel.setProperty("/RupeesFuelLevel0to4Visible", false);
                oViewModel.setProperty("/AmountFuelLevel0to4Visible", false);
                oViewModel.setProperty("/SubmitBtn_FuelLevel0to4Visible", false);
                //end of addition of code for TR S4DK901746

                //Begin of addition of code for TR S4DK901963
                oViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                oViewModel.setProperty("/Rate_FuelLevel0to4Visible", false);
                oViewModel.setProperty("/AvgRate_FuelLevel0to4Visible", false);
                oViewModel.setProperty("/Billdate_FuelLevel1JultoOct", '');
                oViewModel.setProperty("/BillNo_FuelLevel1JultoOct", '');
                oViewModel.setProperty("/ClubbedBillDate_FuelLevel1JultoOct", '');
                //End of addition of code for TR S4DK901963

                oViewModel.setProperty("/CancelBtn", true);
                oViewModel.setProperty("/TotalNoDaysConsidered", false);
                oViewModel.setProperty("/ExpensedperDay", false);
                oViewModel.setProperty("/DaysVehNotUsed", false);

                var date = new Date(),
                    claimTypeItems = this.getView().byId("bomClaimTypeId").getItems();

                if (date.getFullYear() === 2021) {
                    oViewModel.setProperty("/minDateMonthYr", new Date('2021', '06', '01'));
                    oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                } else {
                    //S4DK903853
                    //     oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 6, date.getDate()));
                    //   oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, date.getDate()));
                    oViewModel.setProperty("/minDateMonthYr", new Date(date.getFullYear(), date.getMonth() - 1, "01"));
                    oViewModel.setProperty("/maxDateMonthYr", new Date(date.getFullYear(), date.getMonth(), "01"));
                }



                oViewModel.setProperty("/ClaimItems", claimTypeItems);

                var aNewsPaperTabData = this._NewsPaperEmptyModel(),
                    aMobileTabData = this._MobileEmptyModel(),
                    aFuelTabData = this._FuelEmptyModel(),
                    aAGMTabData = this._AGMEmptyModel(),

                    oNewsPaperModel = new JSONModel(),
                    oMobileModel = new JSONModel(),
                    oFuelModel = new JSONModel(),
                    oAGMModel = new JSONModel();

                oNewsPaperModel.setData(aNewsPaperTabData);
                oMobileModel.setData(aMobileTabData);
                oFuelModel.setData(aFuelTabData);
                oAGMModel.setData(aAGMTabData);

                this.getView().byId("idNewsPaperTable").setModel(oNewsPaperModel, 'NewsPaperTabModel');
                this.getView().byId("idMobileBillTable").setModel(oMobileModel, 'MobileTabModel');
                this.getView().byId("idFuelTable").setModel(oFuelModel, 'FuelTabModel');
                this.getView().byId("idAGMTable").setModel(oAGMModel, 'AGMTabModel');

                this.RegexOnlyNum = /^[0-9]+(\.[0-9]*)?$/;
                this._dateReg = /^\d{2}([./-])\d{2}\1\d{4}$/;

                // sap.m.MessageBox.error("Under Maintenance");
                // return;
            },

            _clearDatafields: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    oModel = new JSONModel(),
                    oModelAgm = new JSONModel();

                if (this._FuelBill) {
                    var arrData = this._FuelEmptyModel(),
                        arrDataAgm = this._AGMEmptyModel();
                    oModel.setData(arrData);
                    oModelAgm.setData(arrDataAgm);
                    this.getView().byId("idFuelTable").setModel(oModel, "FuelTabModel");
                    this.getView().byId("idAGMTable").setModel(oModelAgm, "AGMTabModel");
                } else if (this._newsPaperBill) {
                    var arrData = this._NewsPaperEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idNewsPaperTable").setModel(oModel, "NewsPaperTabModel");
                } else if (this._MobileBill) {
                    var arrData = this._MobileEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                } else if (this._InternetBill) {
                    var arrData = this._MobileEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                } else if (this._HMEBill) {
                    var arrData = this._MobileEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                } else if (this._RefBill) {
                    var arrData = this._MobileEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                } else if (this._DisBill) { // Disability
                    var arrData = this._MobileEmptyModel();
                    oModel.setData(arrData);
                    this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                } else if (this._EVBill) {
                    var arrData = this._FuelEmptyModel(),
                        arrDataAgm = this._AGMEmptyModel();
                    oModel.setData(arrData);
                    oModelAgm.setData(arrDataAgm);
                    this.getView().byId("idFuelTable").setModel(oModel, "FuelTabModel");
                    this.getView().byId("idAGMTable").setModel(oModelAgm, "AGMTabModel");
                }
                this._ReqId = false;
                ViewModel.setProperty("/MonthYearVal", '');
                ViewModel.setProperty("/SelectedReimType", '');
                ViewModel.setProperty("/RefNoValue", '');
                ViewModel.setProperty("/ReqIdValue", '');

                ViewModel.setProperty("/SelecetedVehTyp", '');
                ViewModel.setProperty("/ScaleValue", '');
                ViewModel.setProperty("/DaysCalcVal", '');
                ViewModel.setProperty("/DaysVehNotUsedVal", '');
                ViewModel.setProperty("/LeavesAvailVal", '');
                ViewModel.setProperty("/LDMRoleval", '');
                ViewModel.setProperty("/DriverNameval", '');
                ViewModel.setProperty("/DriverStrtDateval", '');
                ViewModel.setProperty("/RegNoVal", '');
                ViewModel.setProperty("/TotalNoDaysConsideredVal", '');
                ViewModel.setProperty("/ExpensedperDayVal", '');
                ViewModel.setProperty("/DriverCategoryval", '');
                ViewModel.setProperty("/FuelTypeVal", '');
                ViewModel.setProperty("/ElgbleLitreVal", '');
                ViewModel.setProperty("/FinalEligbly", '');
                ViewModel.setProperty("/vehpurscmeval", '');
                ViewModel.setProperty("/FuleExpenseIncuredval", '');
                ViewModel.setProperty("/MobileNo", '');
                ViewModel.setProperty("/MobilePorted", '');
                ViewModel.setProperty("/FuelBillTotalAmt", '');
                ViewModel.setProperty("/NewsTotalAmt", '');
                ViewModel.setProperty("/NewsSalesProceed", '');
                ViewModel.setProperty("/NetAmountNewaPpr", '');
                ViewModel.setProperty("/MobileBillTotalAmt", '');
                ViewModel.setProperty("/FuelBillTotalAmt", '');

                //Begin of addition of code for TR S4DK901746
                ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                //End of addition of code for TR S4DK901746

                //Begin of addition of code for TR S4DK901963
                ViewModel.setProperty("/FuelLevel1JultoOctVisible", false);
                ViewModel.setProperty("/Billdate_FuelLevel1JultoOct", '');
                ViewModel.setProperty("/BillNo_FuelLevel1JultoOct", '');
                ViewModel.setProperty("/ClubbedBillDate_FuelLevel1JultoOct", '');
                //End of addition of code for TR S4DK901963

            },

            _clearDatafieldsFuelSwitch: function (pSelectedKey, pReqId) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    oModel = new JSONModel(),
                    oModelAgm = new JSONModel()
                if (!pReqId) {
                    if (this._FuelBill) {
                        var arrData = this._FuelEmptyModel(),
                            arrDataAgm = this._AGMEmptyModel();
                        oModel.setData(arrData);
                        oModelAgm.setData(arrDataAgm);
                        this.getView().byId("idFuelTable").setModel(oModel, "FuelTabModel");
                        this.getView().byId("idAGMTable").setModel(oModelAgm, "AGMTabModel");
                        ViewModel.setProperty("/SelecetedVehTyp", '');
                        ViewModel.setProperty("/LeavesAvailVal", '');
                        ViewModel.setProperty("/DriverNameval", '');
                        ViewModel.setProperty("/DriverStrtDateval", '');
                        ViewModel.setProperty("/DriverCategoryval", '');
                        ViewModel.setProperty("/RegNoVal", '');
                        ViewModel.setProperty("/FuelTypeVal", '');
                        ViewModel.setProperty("/ElgbleLitreVal", '');
                        ViewModel.setProperty("/FinalEligbly", '');
                        ViewModel.setProperty("/FuelBillTotalAmt", '');

                    } else if (this._newsPaperBill) {
                        var arrData = this._NewsPaperEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idNewsPaperTable").setModel(oModel, "NewsPaperTabModel");
                    } else if (this._MobileBill) {
                        var arrData = this._MobileEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                    } else if (this._InternetBill) {
                        var arrData = this._MobileEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                    } else if (this._HMEBill) {
                        var arrData = this._MobileEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                    } else if (this._RefBill) {
                        var arrData = this._MobileEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                    } else if (this._DisBill) {
                        var arrData = this._MobileEmptyModel();
                        oModel.setData(arrData);
                        this.getView().byId("idMobileBillTable").setModel(oModel, "MobileTabModel");
                    } else if (this._EVBill) {
                        var arrData = this._FuelEmptyModel(),
                            arrDataAgm = this._AGMEmptyModel();
                        oModel.setData(arrData);
                        oModelAgm.setData(arrDataAgm);
                        this.getView().byId("idFuelTable").setModel(oModel, "FuelTabModel");
                        this.getView().byId("idAGMTable").setModel(oModelAgm, "AGMTabModel");
                        ViewModel.setProperty("/SelecetedVehTyp", '');
                        ViewModel.setProperty("/LeavesAvailVal", '');
                        ViewModel.setProperty("/DriverNameval", '');
                        ViewModel.setProperty("/DriverStrtDateval", '');
                        ViewModel.setProperty("/DriverCategoryval", '');
                        ViewModel.setProperty("/RegNoVal", '');
                        ViewModel.setProperty("/FuelTypeVal", '');
                        ViewModel.setProperty("/ElgbleLitreVal", '');
                        ViewModel.setProperty("/FinalEligbly", '');
                        ViewModel.setProperty("/FuelBillTotalAmt", '');

                    }
                    // if (pSelectedKey === 'bomReimb') {
                    //     ViewModel.setProperty("/FuelBillTotalAmt", '');
                    //     // ViewModel.setProperty("/ElgbleLitreVal", '');
                    // } else {
                    //     ViewModel.setProperty("/FuelBillTotalAmt", '');
                    //     ViewModel.setProperty("/LeavesAvailVal", '');
                    //     ViewModel.setProperty("/FinalEligbly", '');
                    // }
                }
            },

            _cleanupDrivers: function (oEvt) {
                var oModel = new JSONModel(),
                    oAppModel = this.getOwnerComponent().getModel(),
                    jsonUrl = jQuery.sap.getModulePath("zbreimrequest.model", "/reimbursement.json");
                oModel.loadData(jsonUrl, "", false);
                this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');

            },

            _onCancelBtnPress: function (oEvt) {

                // Adii Added for IOS on 23.09.2025


                // var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                // if (isIOS) {
                //     var oBtn = this.byId("idCancel");
                //     if (oBtn) {
                //         var applyCancelBtnStyles = function () {
                //             var oDomRef = oBtn.getDomRef();
                //             if (oDomRef) {
                //                 var screenWidth = window.innerWidth;


                //                 if (screenWidth < 400) {
                //                     oDomRef.style.fontSize = "0.75rem";
                //                     oDomRef.style.padding = "0.3rem 0.6rem";
                //                 } else if (screenWidth < 600) {
                //                     oDomRef.style.fontSize = "0.85rem";
                //                     oDomRef.style.padding = "0.4rem 0.8rem";
                //                 } else {
                //                     oDomRef.style.fontSize = "1rem";
                //                     oDomRef.style.padding = "0.5rem 1rem";
                //                 }


                //                 oDomRef.style.whiteSpace = "normal";
                //                 oDomRef.style.wordBreak = "break-word";
                //                 oDomRef.style.overflowWrap = "break-word";
                //                 oDomRef.style.textAlign = "center";
                //                 oDomRef.style.minWidth = "0";
                //                 oDomRef.style.width = "100%";
                //                 oDomRef.style.maxWidth = "100%";
                //                 oDomRef.style.boxSizing = "border-box";
                //                 oDomRef.style.lineHeight = "1.2";
                //                 oDomRef.style.display = "block";
                //                 oDomRef.style.margin = "0.2rem 0";
                //             }
                //         }.bind(this);

                //         oBtn.addEventDelegate({ onAfterRendering: applyCancelBtnStyles }, this);
                //         if (!this._cancelResizeListenerAdded) {
                //             window.addEventListener("resize", applyCancelBtnStyles);
                //             this._cancelResizeListenerAdded = true;
                //         }
                //     }
                // }

                this._onInitAppData();
            },

            //Begin of changes for TR S4DK901522
            //Navigate to Home Page
            onNavToHomePage: function () {
                var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
                oCrossAppNavigator.isIntentSupported(["Shell-home"])
                    .done(function (aResponses) {})
                    .fail(function () {});
                var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
                    target: {
                        shellHash: "#Shell-home"
                        // semanticObject: "Shell",
                        // action: "home"
                    }

                }));

                var url = window.location.href.split('#')[0] + hash;
                // sap.m.URLHelper.redirect(url, true);
                sap.m.URLHelper.redirect(url);
            },
            //End of changes for TR S4DK901522

            //Begin of changes for TR S4DK901746
            _onRateChange_FuelLevel0to4: function (oEvt) {
                var oVal = oEvt.getSource().getValue(),
                    ViewModel = this.getView().getModel("ViewModel"),
                    sProperty;
                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                    return;
                }
                this._onLitresChange_FuelLevel0to4(oEvt);
            },
            _onRupees_LiveChange: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sProperty,
                    oVal = oEvt.getSource().getValue();
                // oValn=(oVal.indexOf(".") >= 0) ? (oVal.substr(0, oVal.indexOf(".")) + oVal.substr(oVal.indexOf("."), 3)) : oVal;
                ViewModel.setProperty("/Rupees_FuelLevel0to4", parseFloat(oVal).toFixed(2));

                //    var validation = this._onNumericValidation(oValn, sProperty);
                //     if (validation) {
                //         oEvt.getSource().setValue('');
                //         ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                //         return;
                //     } else {
                //         ViewModel.setProperty("/Amount_FuelLevel0to4", oValn);
                //     }

            },

            _onRupeesChange_FuelLevel0to4: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    oVal = oEvt.getSource().getValue(),
                    sProperty,
                    validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                    return;
                } else {
                    ViewModel.setProperty("/Rupees_FuelLevel0to4", parseFloat(oVal).toFixed(2));
                    ViewModel.setProperty("/Amount_FuelLevel0to4", parseFloat(oVal).toFixed(2));
                }
            },

            _onLitresChange_FuelLevel0to4: function (oEvt) {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sSelecetedVehTyp = ViewModel.getProperty("/SelecetedVehTyp"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sMessage, sTotal = 0,
                    Amount = 0,
                    oModel = new JSONModel(),
                    oVal = oEvt.getSource().getValue(),
                    sProperty,
                    Maxpric = ViewModel.getProperty("/Maxpric"),
                    FinalEligbly = ViewModel.getProperty("/FinalEligbly"),
                    sRate = ViewModel.getProperty("/Rate_FuelLevel0to4"),
                    sLitres = ViewModel.getProperty("/Litres_FuelLevel0to4");
                var validation = this._onNumericValidation(oVal, sProperty);
                if (validation) {
                    oEvt.getSource().setValue('');
                    ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                    return;
                }
                // for (indx = 0; indx < arrData.length; indx++) {
                if (sRate && parseFloat(sLitres)) {
                    if (sSelecetedVehTyp === 'bom2Wheeler') {
                        if (parseFloat(sLitres) > 0 && parseFloat(sRate) <= Number(Maxpric) && parseFloat(sRate) >= 70) {
                            if (parseFloat(sLitres) <= Number(FinalEligbly)) {
                                Amount = parseFloat(sRate) * parseFloat(sLitres);
                            } else {
                                Amount = parseFloat(sRate) * Number(FinalEligbly);
                            }
                        } else if (parseFloat(sRate) < 70) {
                            sMessage = "Rate should be more than 70.";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        } else if (parseFloat(sLitres) > Number(FinalEligbly)) {
                            sMessage = "For Two wheeler upto " + Number(FinalEligbly) + " Litres can be claimed!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        } else if (parseFloat(sRate) > Number(Maxpric)) {
                            sMessage = "For Two wheeler upto" + " " + Number(Maxpric) + " " + "Rupees can be claimed!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        }
                    } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                        if (parseFloat(sLitres) > 0 && parseFloat(sRate) <= Number(Maxpric) && parseFloat(sRate) >= 70) {
                            if (parseFloat(sLitres) <= Number(FinalEligbly)) {
                                Amount = parseFloat(sRate) * parseFloat(sLitres);
                            } else {
                                Amount = parseFloat(sRate) * Number(FinalEligbly);
                            }
                        } else if (parseFloat(sRate) < 70) {
                            sMessage = "Rate should be more than 70.";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        } else if (parseFloat(sLitres) > Number(FinalEligbly)) {
                            sMessage = "For Four wheeler upto " + Number(FinalEligbly) + " Litres can be claimed!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        } else if (parseFloat(sRate) > Number(Maxpric)) {
                            sMessage = "For Four wheeler upto" + " " + Number(Maxpric) + " " + "Rupees can be claimed!";
                            this._MessageBox(sMessage, bCompact);
                            ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                            ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                            ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                            return;
                        }
                    } else {
                        sMessage = "Please select Vehical type!";
                        this._MessageBox(sMessage, bCompact);
                        ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                        ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                        ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                        return;
                    }
                    Amount = Amount.toFixed(2).toString();
                    sTotal = parseFloat(Amount);
                } else {
                    ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                    if (parseFloat(sLitres) == 0) {
                        sMessage = "Litres can not be 0.";
                        this._MessageBox(sMessage, bCompact);
                        ViewModel.setProperty("/Rate_FuelLevel0to4", '');
                        ViewModel.setProperty("/Litres_FuelLevel0to4", '');
                        ViewModel.setProperty("/Amount_FuelLevel0to4", '');
                        return;
                    }
                }
                // }
                ViewModel.setProperty("/Amount_FuelLevel0to4", (sTotal.toFixed(2)).toString());
                // if (sTotal) {
                // object = Object.assign({}, aDeclarData);
                // objects = Object.assign({}, object.Declare);
                // objects[27].declaration = Number(objects[26].declaration) + Number(sTotal);
                // oModel.setData(aDeclarData);
                // this.getView().byId("idbomDeclaration").setModel(oModel, 'DeclarationModel');
                // }

                if (Number(MobileEligibity) < Number(oVal)) {
                    this.getView().byId("idSancAmt").setValue(parseFloat(MobileEligibity).toFixed(2));
                } else {
                    this.getView().byId("idSancAmt").setValue(parseFloat(oVal).toFixed(2));
                }

            },

            //Submit Button - Fuel (Level 0 to 4)
            _onSubmitBtnPress_FuelLevel0to4: function () {


                // Adii Added for IOS on 23.09.2025
                // var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                // if (isIOS) {
                //     var oBtn = this.byId("idSubmitFuelLevel0to4");
                //     if (oBtn) {
                //         var applyBtnStyles = function () {
                //             var oDomRef = oBtn.getDomRef();
                //             if (oDomRef) {
                //                 var screenWidth = window.innerWidth;

                //                 if (screenWidth < 400) {
                //                     oDomRef.style.fontSize = "0.75rem";
                //                     oDomRef.style.padding = "0.3rem 0.6rem";
                //                 } else if (screenWidth < 600) {
                //                     oDomRef.style.fontSize = "0.85rem";
                //                     oDomRef.style.padding = "0.4rem 0.8rem";
                //                 } else {
                //                     oDomRef.style.fontSize = "1rem";
                //                     oDomRef.style.padding = "0.5rem 1rem";
                //                 }

                //                 oDomRef.style.whiteSpace = "normal";
                //                 oDomRef.style.wordBreak = "break-word";
                //                 oDomRef.style.overflowWrap = "break-word";
                //                 oDomRef.style.textAlign = "center";
                //                 oDomRef.style.minWidth = "0";
                //                 oDomRef.style.width = "100%";
                //                 oDomRef.style.maxWidth = "100%";
                //                 oDomRef.style.boxSizing = "border-box";
                //                 oDomRef.style.lineHeight = "1.2";
                //                 oDomRef.style.display = "block";
                //                 oDomRef.style.margin = "0.2rem 0";
                //             }
                //         }.bind(this);

                //         oBtn.addEventDelegate({
                //             onAfterRendering: applyBtnStyles
                //         }, this);

                //         if (!this._iosFuelLevelResizeListenerAdded) {
                //             window.addEventListener("resize", applyBtnStyles);
                //             this._iosFuelLevelResizeListenerAdded = true;
                //         }
                //     }
                // }

                var ViewModel = this.getView().getModel("ViewModel"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sDeclarChkBox = ViewModel.getProperty("/CheckBoxDeclar"),
                    sSelecetedVehTyp = ViewModel.getProperty("/SelecetedVehTyp"),
                    sSelectedVehVis = ViewModel.getProperty("/VehicleType"),
                    sSelectedReimType = ViewModel.getProperty("/SelectedReimType"),
                    sCadreType = ViewModel.getProperty("/CadreType"),
                    snotApplforMnth = ViewModel.getProperty("/NotApplicbleforMonth"),
                    sMessage, sReimtypd = "Fuel",
                    sVehTyp, sAddl1,
                    sZdays = ViewModel.getProperty("/DaysCalcVal"),
                    sLeavAvail = ViewModel.getProperty("/LeavesAvailVal"),
                    sRegno = ViewModel.getProperty("/RegNoVal"),
                    sRegnoValid = this.getView().byId("idCombReg")._getSelectedItemText(),
                    sRegNoVis = ViewModel.getProperty("/RegNo"),
                    sFueltype = ViewModel.getProperty("/FuelTypeVal"),
                    sEliLit = ViewModel.getProperty("/ElgbleLitreVal"),
                    sMis4 = ViewModel.getProperty("/ElgbleLitreValDeclare"),
                    sAddl5 = ViewModel.getProperty("/FinalEligbly"),
                    sExpincured = ViewModel.getProperty("/FuleExpenseIncuredval"),
                    sMaxpric = ViewModel.getProperty("/Maxpric"),
                    sMis1 = ViewModel.getProperty("/Litres_FuelLevel0to4"),
                    sMis0 = ViewModel.getProperty("/Rupees_FuelLevel0to4"),
                    sMis2 = ViewModel.getProperty("/Rate_FuelLevel0to4"),
                    sAmtclaim = ViewModel.getProperty("/Amount_FuelLevel0to4"),
                    sMthyrs = ViewModel.getProperty("/MonthYearVal"),
                    sPfno = ViewModel.getProperty("/Pfno"),
                    sName = ViewModel.getProperty("/Name"),
                    sCadre = ViewModel.getProperty("/Cadre"),
                    sBranch = ViewModel.getProperty("/Branch"),
                    sZone = ViewModel.getProperty("/Zone"),
                    sScalclaim = ViewModel.getProperty("/ScaleValue");

                if (this._FuelBill && (sCadreType == "Level1" || sCadreType == "Level98")) {

                    //Begin of addition of code for TR S4DK901834
                    if (sSelecetedVehTyp == '' && sSelectedVehVis == true) {
                        sMessage = "You can not Claim for Fuel since Vehicle Type is missing in system!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834

                    //Begin of addition of code for TR S4DK901834
                    if (sRegnoValid == '' && sRegNoVis == true) {
                        sMessage = "You can not Claim for Fuel since Vehicle Registration No is missing in system!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834

                    if (sFueltype == 'ELECTRIC') {
                        sMessage = "Please punch under 'E-VEHICLE' reimbursement";
                        this._MessageBox(sMessage, bCompact);
                        return;

                    }

                    //Begin of addition of code for TR S4DK901824
                    //Fuel submission allowed to Level 0 (Level98) only after Nov 2021
                    if (sCadreType == 'Level98') {
                        if (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11) {
                            sMessage = "You can Claim for Fuel from November 2021!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK901824

                    //Begin of addition of code for TR S4DK901963
                    if (sCadreType == 'Level1' && sSelectedReimType == 'bomReimb' && (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11)) {
                        var sBillNo = ViewModel.getProperty("/BillNo_FuelLevel1JultoOct"),
                            sClubbedBillDate = ViewModel.getProperty("/ClubbedBillDate_FuelLevel1JultoOct"),
                            countBillNo = (sBillNo.match(/,/g) || []).length,
                            countBillDate = (sClubbedBillDate.match(/,/g) || []).length;

                        if (countBillNo !== countBillDate) {
                            sMessage = "Bill No and Bill Dates are not equal in length. They should be equally separated using commas(,)!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }

                    } else {
                        var sBillNo = '',
                            sClubbedBillDate = '';
                    }
                    //End of addition of code for TR S4DK901963


                    if (sSelecetedVehTyp === 'bom2Wheeler') {
                        sVehTyp = '13';
                    } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                        sVehTyp = '12';
                    }

                    if (sSelectedReimType == 'bomReimb') {
                        sAddl1 = 'R1';
                    } else if (sSelectedReimType === 'bomDeclare') {
                        sAddl1 = 'D';
                    }

                    if (!sMis1) {
                        sMessage = "Litres can not be left empty while submitting the request";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    if (!sMis2) {
                        sMessage = "Rate can not be left empty while submitting the request";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    //Begin of addition of code for TR S4DK904638 - Eligibility and Final Eligibilty can not be initial
                    if (!parseFloat(sEliLit) || !parseFloat(sAddl5)) {
                        sMessage = "Please maintain Eligibility to proceed";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK904638

                    if (!sDeclarChkBox) {
                        sMessage = "Please Agree Declaration!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    if (snotApplforMnth == "X" && sReimType1 == "Fuel") {
                        snotApplforMnth = "";
                    }

                    if (snotApplforMnth) {
                        if (snotApplforMnth == 'X') {
                            // sMessage = "You are on Leave for the month, cannot claim!";
                            sMessage = "You are on Sabbatical/Suspension/unauthorised/LWP Leave for the month, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'B') {
                            sMessage = "Employee should belong to same Branch!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'C') {
                            sMessage = "Employee is neither PTS nor SUBSTAFF!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'O') {
                            sMessage = "Claim for this Month is already Raised / Approved!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'R') {
                            sMessage = "Claim for this Month is already Raised / Approved!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'D') {
                            sMessage = "Driver name is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                        }
                        return;
                    }

                    //Payload for Submit
                    var oTemp_JSON = new JSONModel({
                        "Addl1": sAddl1,
                        "Reimtypd": sReimtypd,
                        "Addl4": sCadreType,
                        "Mthyrs": sMthyrs,
                        "Pfno": sPfno,
                        "Name": sName,
                        "Cadre": sCadre,
                        "Branch": sBranch,
                        "Zone": sZone,
                        "Scalclaim": sScalclaim,
                        "VehTyp": sVehTyp,
                        "Zdays": sZdays,
                        "LeavAvail": sLeavAvail,
                        "Regno": sRegno,
                        "Fueltype": sFueltype,
                        "EliLit": sEliLit,
                        "Mis4": sMis4,
                        "Addl5": sAddl5,
                        "Expincured": sExpincured,
                        "Maxpric": sMaxpric,
                        "Mis1": sMis1,
                        "Mis2": sMis2,
                        "Amtclaim": sAmtclaim,
                        "Billnos": sBillNo,
                        "Billdates": sClubbedBillDate
                    });

                    this.getView().setBusy(true);
                    this.getModel().create("/FuelReimSet", oTemp_JSON.getData(), {
                        success: this._onbomSubmitReqCreateSuccess.bind(this),
                        error: this._onbomSubmitReqCreateFail.bind(this)
                    })

                } else if (this._EVBill && (sCadreType == "Level1" || sCadreType == "Level98")) {

                    //Begin of addition of code for TR S4DK901834
                    if (sSelecetedVehTyp == '' && sSelectedVehVis == true) {
                        sMessage = "You can not Claim for Fuel since Vehicle Type is missing in system!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    //Begin of addition of code for TR S4DK901834
                    if (sRegnoValid == '' && sRegNoVis == true) {
                        sMessage = "You can not Claim for Fuel since Vehicle Registration No is missing in system!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK901834
                    if (sFueltype != 'ELECTRIC') {
                        sMessage = "Please punch under 'Fuel Bill' reimbursement";
                        this._MessageBox(sMessage, bCompact);
                        return;

                    }

                    var sReimtypdE = "E-VEHICLE";

                    //Begin of addition of code for TR S4DK901824
                    //Fuel submission allowed to Level 0 (Level98) only after Nov 2021
                    if (sCadreType == 'Level98') {
                        if (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11) {
                            sMessage = "You can Claim for Fuel from November 2021!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }
                    }
                    //End of addition of code for TR S4DK901824

                    //Begin of addition of code for TR S4DK901963
                    if (sCadreType == 'Level1' && sSelectedReimType == 'bomReimb' && (Number(sMthyrs.split('-')[1]) === 2021 && Number(sMthyrs.split('-')[0]) < 11)) {
                        var sBillNo = ViewModel.getProperty("/BillNo_FuelLevel1JultoOct"),
                            sClubbedBillDate = ViewModel.getProperty("/ClubbedBillDate_FuelLevel1JultoOct"),
                            countBillNo = (sBillNo.match(/,/g) || []).length,
                            countBillDate = (sClubbedBillDate.match(/,/g) || []).length;

                        if (countBillNo !== countBillDate) {
                            sMessage = "Bill No and Bill Dates are not equal in length. They should be equally separated using commas(,)!";
                            this._MessageBox(sMessage, bCompact);
                            return;
                        }

                    } else {
                        var sBillNo = '',
                            sClubbedBillDate = '';
                    }
                    //End of addition of code for TR S4DK901963



                    if (sSelecetedVehTyp === 'bom2Wheeler') {
                        sVehTyp = '13';
                    } else if (sSelecetedVehTyp === 'bom4Wheeler') {
                        sVehTyp = '12';
                    }

                    if (sSelectedReimType == 'bomReimb') {
                        sAddl1 = 'R1';
                    } else if (sSelectedReimType === 'bomDeclare') {
                        sAddl1 = 'D';
                    }

                    if (!sMis0) {
                        sMessage = "Rupees can not be left empty while submitting the request";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }

                    // if (!sMis2) {
                    //     sMessage = "Rate can not be left empty while submitting the request";
                    //     this._MessageBox(sMessage, bCompact);
                    //     return;
                    // }

                    //Begin of addition of code for TR S4DK904638 - Eligibility and Final Eligibilty can not be initial
                    if (!parseFloat(sEliLit) || !parseFloat(sAddl5)) {
                        sMessage = "Please maintain Eligibility to proceed";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    //End of addition of code for TR S4DK904638

                    if (!sDeclarChkBox) {
                        sMessage = "Please Agree Declaration!";
                        this._MessageBox(sMessage, bCompact);
                        return;
                    }
                    if (snotApplforMnth == "X" && sReimType1 == "Fuel") {
                        snotApplforMnth = "";
                    }
                    if (snotApplforMnth) {
                        if (snotApplforMnth == 'X') {
                            // sMessage = "You are on Leave for the month, cannot claim!";
                            sMessage = "You are on Sabbatical/Suspension/unauthorised/LWP Leave for the month, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'B') {
                            sMessage = "Employee should belong to same Branch!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'C') {
                            sMessage = "Employee is neither PTS nor SUBSTAFF!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'R') {
                            sMessage = "Claim for this Month is already Raised / Approved!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'O') {
                            sMessage = "Claim for this Month is already Raised / Approved!";
                            this._MessageBox(sMessage, bCompact);
                        } else if (snotApplforMnth == 'D') {
                            sMessage = "Driver name is not maintained, cannot claim!";
                            this._MessageBox(sMessage, bCompact);
                        }
                        return;
                    }

                    //Payload for Submit
                    var oTemp_JSON = new JSONModel({
                        "Addl1": sAddl1,
                        "Reimtypd": sReimtypdE,
                        "Addl4": sCadreType,
                        "Mthyrs": sMthyrs,
                        "Pfno": sPfno,
                        "Name": sName,
                        "Cadre": sCadre,
                        "Branch": sBranch,
                        "Zone": sZone,
                        "Scalclaim": sScalclaim,
                        "VehTyp": sVehTyp,
                        "Zdays": sZdays,
                        "LeavAvail": sLeavAvail,
                        "Regno": sRegno,
                        "Fueltype": sFueltype,
                        "EliLit": sEliLit,
                        "Mis4": sMis4,
                        "Addl5": sAddl5,
                        "Expincured": sExpincured,
                        "Maxpric": sMaxpric,
                        "Mis1": sMis0,
                        "Mis2": sMis2,
                        "Amtclaim": sAmtclaim,
                        "Billnos": sBillNo,
                        "Billdates": sClubbedBillDate
                    });

                    this.getView().setBusy(true);
                    this.getModel().create("/FuelReimSet", oTemp_JSON.getData(), {
                        success: this._onbomSubmitReqCreateSuccess.bind(this),
                        error: this._onbomSubmitReqCreateFail.bind(this)
                    })

                }
            },

            _onbomSubmitReqCreateSuccess_FuelLevel0to4: function (oEvt) {

            },
            //End of changes for TR S4DK901746

            // Begin of changes for TR
            // _onMobileBillReimPress1: function () {
            //     var sMessage = "Under Maintenance !!!";
            //     this._MessageBoxReimType(sMessage);
            // },
            // End of changes for TR


            //Begin of addition of code for TR S4DK901963

            //validate Bill Date for Level 1 - July to Oct 2021
            _onFuelDateValidate_FuelLevel1JultoOct: function () {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sMonthYr = ViewModel.getProperty("/MonthYearVal"),
                    bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length,
                    sBilldate = ViewModel.getProperty("/Billdate_FuelLevel1JultoOct");

                if (parseInt(sMonthYr.split('-')[0]) !== parseInt(sBilldate.split('.')[1]) || parseInt(sMonthYr.split('-')[1]) !== parseInt(sBilldate.split('.')[2])) {
                    MessageBox.warning(
                        "Please select the correct Month and Year as per above selection!", {
                            styleClass: bCompact ? "sapUiSizeCompact" : "",
                            onClose: function (sAction) {
                                ViewModel.setProperty("/Billdate_FuelLevel1JultoOct", '');
                            }
                        }
                    );
                }
            },

            _onPressAdd_FuelLevel1JultoOct: function () {
                var ViewModel = this.getView().getModel("ViewModel"),
                    sMessage,
                    sBilldate = ViewModel.getProperty("/Billdate_FuelLevel1JultoOct");

                if (sBilldate) {
                    var sClubbedBillDate = ViewModel.getProperty("/ClubbedBillDate_FuelLevel1JultoOct");
                    if (sClubbedBillDate) {
                        sClubbedBillDate = sClubbedBillDate + ", " + sBilldate;
                    } else {
                        sClubbedBillDate = sBilldate;
                    }
                    ViewModel.setProperty("/ClubbedBillDate_FuelLevel1JultoOct", sClubbedBillDate);
                    ViewModel.setProperty("/Billdate_FuelLevel1JultoOct", '');
                } else {
                    sMessage = "Please select Bill Date to Add!";
                    this._MessageBox(sMessage);
                }
            },
            //Event triggered on F4 of switch pernr input is selected
            onValueHelpWithSuggestionsRequested: function (oEvent) {

                this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
                this._oValueHelpDialog = sap.ui.xmlfragment("EmpFrag",
                    "zbreimrequest.Fragment.ValueHelpDialogFilterbarWithSuggestions",
                    this
                );
                this.getView().addDependent(this._oValueHelpDialog);
                this.EmpInput = oEvent.getSource();
                this._oValueHelpDialog.open();
                // this.CompanyCode = sap.ui.core.Fragment.byId("swicthUser", "idOthersPerrn").getValue();
                // sap.ui.core.Fragment.byId("EmpFrag", "idSrchPf").setValue(this.CompanyCode);
                // if (this.CompanyCode === "") {
                //     this.CompanyCode = "*";
                // }
                this.branch = "N";
                this.zone = "Y";
                var uri = "(p_pernr='*',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialog.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                    templateShareable: false,

                });

            },

            //Event triggered on Search is utilized in F4 help
            onSearch: function (oEvent) {
                // var sValue = oEvent.getParameter("value");
                var sValue = oEvent.mParameters.query;
                this.CompanyCode = sValue;
                if (this.CompanyCode === "") {
                    this.CompanyCode = "*";
                }
                this.branch = "N";
                this.zone = "Y";
                var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialog.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                    templateShareable: false,

                });

            },
            //Event triggered on "OK" button of f4 help dialog is pressed
            onConfirm: function (oEvent) {
                // sap.ui.core.Fragment.byId("swicthUser", "idOthersPerrn").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
                this.getView().getModel("ViewModel").setProperty("/RefNoValue", oEvent.getSource().getBindingContext().getProperty("PERNR"));
                var snewEmpID = oEvent.getSource().getBindingContext().getProperty("PERNR");
                this._oValueHelpDialog.destroy();
                this.onActionEmpID(snewEmpID);
            },

            //Event triggered on cancel/close of F4 Dialog is pressed
            fnCancel: function () {
                this._oValueHelpDialog.destroy();
                this.CompanyCode = "*";
                this.branch = "N";
                this.zone = "N";
            },

            //End of addition of code for TR S4DK901963


            //Event triggered on Branch checkbox is selected
            fnSelectCheckBox: function () {
                var oSelected = sap.ui.core.Fragment.byId("EmpFrag", "idBranchchk").getSelected();
                if (oSelected === true) {
                    this.branch = "Y";
                } else {
                    this.branch = "N"
                }

                var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialog.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                    templateShareable: false,

                });
            },

            //Event triggered on Zone checkbox is selected
            fnSelectCheckBoxzone: function () {
                var oSelected = sap.ui.core.Fragment.byId("EmpFrag", "idZonechk").getSelected();
                if (oSelected === true) {
                    this.zone = "Y";
                } else {
                    this.zone = "N"
                }

                var uri = "(p_pernr='" + this.CompanyCode + "',p_branch='" + this.branch + "',p_ZZONE='" + this.zone + "')/Set";
                this._oValueHelpDialog.setModel(this.oValueHelpModel);
                sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
                    templateShareable: false,

                });
            },

            // _validateUser: function () {
            //     debugger;
            //     if (!this._ValidateDialog) {
            //         this._ValidateDialog = sap.ui.xmlfragment(
            //             "zreimbursementreq6in1.Fragment.Authenticate",
            //             this
            //         );
            //         this.getView().addDependent(this._ValidateDialog);
            //     }
            //     this._ValidateDialog.open();
            // },

            // //  Password
            // onPressPassword: function (oEvt) {
            //     debugger;
            //     var Enteredvalue = sap.ui.getCore().byId('idpassword').getValue();
            //     if (masName === "Disability") {
            //         var PW = "Disb@123";
            //         if (Enteredvalue === PW) {
            //             this.flag = true;
            //             this._onDisPress(oEvt);
            //             this._ValidateDialog.close();
            //             sap.ui.getCore().byId('idpassword').setValueState("None");
            //             sap.ui.getCore().byId('idpassword').setValue("");
            //         } else {
            //             sap.ui.getCore().byId('idpassword').setValue("");
            //             sap.ui.getCore().byId('idpassword').setValueState("Error");
            //         }
            //     }
            // },

            // // Password used
            // onPressCancelpassword: function () {
            //     this._ValidateDialog.close();
            //     this._onDisPress();
            // },
        });
    });