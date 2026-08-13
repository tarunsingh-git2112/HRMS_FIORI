sap.ui.define([
    // "sap/ui/core/mvc/Controller",
    "zbesrepresent/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/m/UploadCollectionParameter",
    "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Text",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/library",
    'sap/m/ButtonType',
    'sap/ui/layout/form/SimpleForm',
],

    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (BaseController, JSONModel, DateFormat, MessageBox, MessageToast, UploadCollectionParameter, ValueHelpDialog, Filter, FilterOperator, Dialog, Label, Text, TextArea, Button, MobileLibrary, ButtonType, SimpleForm) {
        "use strict";
        var that, oDialog1, RepresentLocalMDL, HistoryModel, sPernr, sOthersPerrn, sReqId = "", oServiceModel, excelContent = [];
        return BaseController.extend("zbesrepresent.controller.View1", {
            onInit: function () {
                // IOS Device Submit and Cancel Button handling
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
                                    text: "Submit",
                                    type: "Accept",
                                    id: "idBtnSubmit",
                                    press: this.onPressSubmit.bind(this),
                                    layoutData: new sap.m.FlexItemData({ styleClass: "iosButtonSpacing" })
                                }),
                                new sap.m.Button({
                                    text: "Cancel",
                                    type: "Reject",
                                    id: "idBtnCancel",
                                    visible: true,
                                    press: this.onPressCancel.bind(this),
                                    layoutData: new sap.m.FlexItemData({ styleClass: "iosButtonSpacing" })
                                })
                            ]
                        });
                        oToolbar.addContent(oHBox);
                    }
                }
                that = this;

                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel();

                //Local Model
                RepresentLocalMDL = new JSONModel();
                this.getView().setModel(RepresentLocalMDL, "RepresentLocalMDL");
                RepresentLocalMDL.setSizeLimit("10000");

                //Claim History
                var sEmptyUC = [];
                HistoryModel = new JSONModel([]);
                HistoryModel.setData(sEmptyUC);
                this.getView().setModel(HistoryModel, "HistoryModel");

                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                sPernr = fnGetuser.substring(2, 7);

                // sPernr = "30189";
                // sPernr = "32963";
                // sPernr = "30496";
                // sPernr = "32990";
                // sPernr = "13665";

                sOthersPerrn = "";
                this.getCall();
            },

            getCall: function () {
                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show();

                oBackEndModel.read("/RepresentSet(RequestId='" + sOthersPerrn + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                    urlParameters: {
                        "$expand": "Attachment"
                    },
                    success: (this._fGetRepresentHeaderSuccess),
                    error: (this._fBackEndInvocationError)
                });
            },

            _fGetRepresentHeaderSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                var url = window.location.href.split('#')[0];
                if ((oData.Status == "LOGOUT") && (sap.ui.Device.system.phone) || (oData.Status == "LOGOUT") && (url.includes("testbomhrms.bankofmaharashtra.in")) || (oData.Status == "LOGOUT") && (url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                    that.OTP();
                } else {
                    that.getView().getModel("RepresentLocalMDL").setData(oData);

                    //Removing intial zeros from PF in Header 
                    var HeaderPF1 = that.getView().getModel("RepresentLocalMDL").getProperty("/Pernr");
                    var HeaderPF = HeaderPF1.substring(3, 8);
                    that.getView().getModel("RepresentLocalMDL").setProperty("/Pernr", HeaderPF);

                    //Officer-Award Flag
                    var sOfficerAwardFlag = that.getView().getModel("RepresentLocalMDL").getProperty("/Officerawardflag");
                    if (sOfficerAwardFlag == "O") {
                        that.getView().byId("idTRCityAgglo").setVisible(false);
                    } else if (sOfficerAwardFlag == "A") {
                        that.getView().byId("idTRCityAgglo").setVisible(true);
                    }

                    if (oData.TransferOrder == "") {
                        that.getView().byId("idBtnSubmit").setVisible(false);
                        that.getView().byId("idBtnCancel").setVisible(false);
                        sap.m.MessageBox.error("No request is pending for representation");
                    }
                }
            },

            //Navigate to Home Page
            onNavToHomePage: function () {
                var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
                oCrossAppNavigator.isIntentSupported(["Shell-home"])
                    .done(function (aResponses) { })
                    .fail(function () { });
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

            // OTP Validation for Mobile Apps and Test Bom and HRMS URL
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
                                        }
                                        else if (self.Input1 === self.Input2) {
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
                                                            error: (that._fBackEndInvocationError2)
                                                        });
                                                    }
                                                }
                                            });
                                        }
                                        else {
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
                                            if ((url.includes("testbomhrms.bankofmaharashtra.in"))) {
                                                window.location.href = "https://testbomhrms.bankofmaharashtra.in/sap/public/bc/icf/logoff?sap-client=220";
                                            }
                                            if ((url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                                                window.location.href = "https://bomstaffhrms.bankofmaharashtra.in/sap/public/bc/icf/logoff?sap-client=420";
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
                                error: (that._fBackEndInvocationError2)
                            });
                            oDialog1.destroy();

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
                    that.getCall();
                }
                else {
                    sap.m.MessageBox.error("Incorrect OTP", {
                        title: "Error",
                        actions: [sap.m.MessageBox.Action.OK],
                        EmphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                var url = window.location.href.split('#')[0];
                                if ((url.includes("testbomhrms.bankofmaharashtra.in"))) {
                                    window.location.href = "https://testbomhrms.bankofmaharashtra.in/sap/public/bc/icf/logoff?sap-client=220";
                                }
                                if ((url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                                    window.location.href = "https://bomstaffhrms.bankofmaharashtra.in/sap/public/bc/icf/logoff?sap-client=420";
                                }
                            }
                        }
                    });
                }
            },

            // Captcha Copy Restrictions
            CaptchaCopy: function () {
                $('#captchacheck').on("paste", function (e) {
                    e.preventDefault();
                });
            },

            // Error Code for OTP set
            _fBackEndInvocationError2: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                var Mssg = oData.responseText.slice(72, 101);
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


            _fBackEndInvocationError: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("RepresentLocalMDL").setProperty("/SubmitEnable", true);
                var sMsg;
                if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                    sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                } else {
                    sMsg = oData.responseText;
                }

                sap.m.MessageBox.error(sMsg);
            },

            //Payload Attachment
            onAttachmentPress: function (oEvent) {
                var oUploadCollection = oEvent.getSource();
                // Header Token
                var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
                    name: "x-csrf-token",
                    value: "securityTokenFromModel"
                });
                oUploadCollection.addHeaderParameter(oCustomerHeaderToken);

                //files with same name - not allowed
                var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
                var uploadedFileNam = fileContent.name;
                var UI_items = oEvent.getSource().getItems();
                for (var a = 0; a < UI_items.length; a++) {
                    if (uploadedFileNam == UI_items[a].getFileName()) {
                        var msg = "Files cannot be uploaded with same name. Please rename the file and try uploading again";
                        MessageBox.success(msg, {
                            title: "Information"
                        });
                        oEvent.getSource().removeItem(a);
                        return;
                    }
                }

                sap.m.MessageToast.show("File Selected");
                // For Files to base64 string array-----
                //	var j = 0;
                //	var filedata = [];
                excelContent = [];
                that = this;
                if (window.File && window.FileReader && window.FileList && window.Blob) {
                    // var viewId = this.getView().getId();
                    // var b = document.getElementById(viewId + "--UploadCollection");
                    //	b.addEventListener('change', handleFileSelect, false);
                    this.handleFileSelect(oEvent);
                } else {
                    //alert('The File APIs are not fully supported in this browser.');
                }
            },

            handleFileSelect: function (evt) {
                var ftype1;
                var filedata = [];
                var j = 0;
                //	var files = evt.target.files;
                var files = evt.getParameters().files;
                for (var i = 0; i < files.length; i++) {
                    var file = files[i];
                    var reader = new FileReader();
                    var Linum = j;
                    /*	var fname = files.item(name).name;
                        var fileName = files.item(name).name;
                        var ftype = files.item(name).type;*/
                    var fname = file.name;
                    var ftype = file.type;

                    if (ftype === "image/jpeg") {
                        ftype1 = ".JPG";
                    } else if (ftype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                        ftype1 = ".xlsx";
                    } else if (ftype === "application/kswps") {
                        ftype1 = ".PDF";
                    } else {
                        ftype1 = ftype;
                    }
                    reader.onload = function (readerEvt) {
                        var binaryString;
                        if (!readerEvt) {
                            binaryString = reader.content;
                        } else {
                            binaryString = readerEvt.target.result;
                        }
                        var base64 = btoa(binaryString);
                        var xfdata = {
                            Linum: Linum.toString(),
                            Fname: fname.toString(),
                            Ftype: ftype1.toString(),
                            Fdata: base64
                        };
                        filedata.push(xfdata);
                        excelContent.push(filedata);
                        // aUploadedAtttachArray.push(xfdata);
                        var oModel = that.getView().getModel("ProjectData");
                        var oModelData = oModel.getData();
                        oModelData.Attachments.push(xfdata);
                    };
                    if (FileReader.prototype.readAsBinaryString === undefined) {
                        FileReader.prototype.readAsBinaryString = function (
                            fileData) {
                            var binary = "";
                            var pt = this;
                            var reader = new FileReader();
                            reader.onload = function (readerEvt) {
                                var bytes = new Uint8Array(
                                    reader.result);
                                var length = bytes.byteLength;
                                for (var i = 0; i < length; i++) {
                                    binary += String.fromCharCode(bytes[i]);
                                }
                                pt.content = binary;
                                $(pt).trigger('onload');
                            };
                            reader.readAsArrayBuffer(fileData);
                            excelContent.push(filedata);
                            //		var fileName = filedata[0].Fname;

                        };
                    }
                    reader.readAsBinaryString(file);
                    j = j + 1;

                }
            },

            //Submit Button
            onPressSubmit: function () {
                // this.getView().getModel("RepresentLocalMDL").setProperty("/SubmitEnable", false);
                var oHeadData = {};

                //Req ID
                // var oDatTime1 = new Date();
                // var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                //     pattern: "yyyyMMddHHmmss",
                // });
                // var oDatTime = oFormatDate.format(oDatTime1);

                // if (sOthersPerrn !== "") { //Other Pernr
                //     sReqId = "TR" + oDatTime + sOthersPerrn;
                // } else { //Pernr
                //     sReqId = "TR" + oDatTime + sPernr;
                // }

                //Header Data
                oHeadData.RequestId = this.getView().getModel("RepresentLocalMDL").getProperty("/RequestId");
                oHeadData.Pernr = this.getView().getModel("RepresentLocalMDL").getProperty("/Pernr");
                oHeadData.TransferType = this.getView().getModel("RepresentLocalMDL").getProperty("/TransferType");
                oHeadData.TransferText = this.getView().getModel("RepresentLocalMDL").getProperty("/TransferText");
                oHeadData.RequestedByPernr = this.getView().getModel("RepresentLocalMDL").getProperty("/RequestedByPernr");
                oHeadData.RequestStatus = this.getView().getModel("RepresentLocalMDL").getProperty("/RequestStatus");
                oHeadData.ApprovalStatus = this.getView().getModel("RepresentLocalMDL").getProperty("/ApprovalStatus");
                oHeadData.CreateDate = this.getView().getModel("RepresentLocalMDL").getProperty("/CreateDate");
                oHeadData.CreateTime = this.getView().getModel("RepresentLocalMDL").getProperty("/CreateTime");
                oHeadData.SelfRepresentation2ndTime = this.getView().getModel("RepresentLocalMDL").getProperty("/SelfRepresentation2ndTime");
                oHeadData.RepresentationAction = this.getView().getModel("RepresentLocalMDL").getProperty("/RepresentationAction");
                oHeadData.RepresentationReason = this.getView().getModel("RepresentLocalMDL").getProperty("/RepresentationReason");
                oHeadData.RepresentationDate = this.getView().getModel("RepresentLocalMDL").getProperty("/RepresentationDate");
                oHeadData.RepresentationTime = this.getView().getModel("RepresentLocalMDL").getProperty("/RepresentationTime");
                oHeadData.Sname = this.getView().getModel("RepresentLocalMDL").getProperty("/Sname");
                oHeadData.Zcadre = this.getView().getModel("RepresentLocalMDL").getProperty("/Zcadre");
                oHeadData.CadreDesignation = this.getView().getModel("RepresentLocalMDL").getProperty("/CadreDesignation");
                oHeadData.Zzone = this.getView().getModel("RepresentLocalMDL").getProperty("/Zzone");
                oHeadData.ZoneText = this.getView().getModel("RepresentLocalMDL").getProperty("/ZoneText");
                oHeadData.Zbranch = this.getView().getModel("RepresentLocalMDL").getProperty("/Zbranch");
                oHeadData.BranchText = this.getView().getModel("RepresentLocalMDL").getProperty("/BranchText");
                oHeadData.Plans = this.getView().getModel("RepresentLocalMDL").getProperty("/Plans");
                oHeadData.Officerawardflag = this.getView().getModel("RepresentLocalMDL").getProperty("/Officerawardflag");
                oHeadData.ZzoneBfRep = this.getView().getModel("RepresentLocalMDL").getProperty("/ZzoneBfRep");
                oHeadData.ZzoneBfRepText = this.getView().getModel("RepresentLocalMDL").getProperty("/ZzoneBfRepText");
                oHeadData.ZbranchBfRep = this.getView().getModel("RepresentLocalMDL").getProperty("/ZbranchBfRep");
                oHeadData.ZbranchBfRepText = this.getView().getModel("RepresentLocalMDL").getProperty("/ZbranchBfRepText");
                oHeadData.OrgehBfRep = this.getView().getModel("RepresentLocalMDL").getProperty("/OrgehBfRep");
                oHeadData.OrgehBfRepText = this.getView().getModel("RepresentLocalMDL").getProperty("/OrgehBfRepText");
                oHeadData.JoiningDate = this.getView().getModel("RepresentLocalMDL").getProperty("/JoiningDate");
                oHeadData.TransferOrder = this.getView().getModel("RepresentLocalMDL").getProperty("/TransferOrder");
                oHeadData.TransferOrderDate = this.getView().getModel("RepresentLocalMDL").getProperty("/TransferOrderDate");
                oHeadData.PlansBfRep = this.getView().getModel("RepresentLocalMDL").getProperty("/PlansBfRep");
                oHeadData.PlansBfRepText = this.getView().getModel("RepresentLocalMDL").getProperty("/PlansBfRepText");
                oHeadData.CityAgglomeration = this.getView().getModel("RepresentLocalMDL").getProperty("/CityAgglomeration");

                //Attachments
                var oUploadCollection = this.getView().byId("UploadCollection");
                var cFiles = oUploadCollection.getItems().length;
                var uploadInfo = cFiles + " file(s)";
                //Remove deleted Attachments
                var UI_items = oUploadCollection.getItems();
                var oModelData = this.getView().getModel("ProjectData").getData();
                if (oModelData.Attachments.length > 0) {
                    for (var i = 0; i < oModelData.Attachments.length; i++) {
                        var attachFound = false;
                        var oModelData_fileName = oModelData.Attachments[i].Fname;
                        for (var j = 0; j < UI_items.length; j++) {
                            if (oModelData.Attachments[i].Fname == UI_items[j].getFileName()) {
                                attachFound = true;
                            }
                        }
                        if (attachFound == false) {
                            oModelData.Attachments.splice(i, 1);
                        }
                    }
                }

                //final attachment list - to be pushed with payload
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                var aFinalAttachArray = [];
                for (var k = 0; k < oModelData.Attachments.length; k++) {
                    var aAttachObj = {
                        RequestId: this.getView().getModel("RepresentLocalMDL").getProperty("/RequestId"),
                        Pernr: this.getView().getModel("RepresentLocalMDL").getProperty("/Pernr"),
                        FileName: oModelData.Attachments[k].Fname,
                        Value: oModelData.Attachments[k].Fdata,
                        MimeType: oModelData.Attachments[k].Ftype
                    };
                    aFinalAttachArray.push(aAttachObj);
                }
                oHeadData.Attachment = aFinalAttachArray;

                var oBackEndModel = this.getOwnerComponent().getModel();
                oBackEndModel.setUseBatch(false);
                sap.ui.core.BusyIndicator.show(0);
                oBackEndModel.create(
                    "/RepresentSet", oHeadData, {
                    success: jQuery.proxy(this._fcreateSuccess, this),
                    error: jQuery.proxy(this._fBackEndInvocationError, this)
                });
            },

            _fcreateSuccess: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("RepresentLocalMDL").setProperty("/SubmitEnable", true);

                if (response.statusCode == "201") {

                    sap.m.MessageBox.success("Request: " + oData.RequestId + " submitted and sent for approval", {
                        title: "Success",
                        actions: [MessageBox.Action.OK],
                        emphasizedAction: sap.m.MessageBox.Action.OK,
                        onClose: function (oAction) {
                            if (oAction === "OK") {
                                that.getView().byId("idBtnSubmit").setVisible(false);
                                that.getView().byId("idBtnCancel").setVisible(false);
                                that.onPressCancel(); //clearing the fields,post submission

                            }
                        }
                    });

                } else {
                    sap.m.MessageBox.error("Error Occured at backend", {
                        title: "Error"
                    });
                }

            },

            //Clear Fields
            onPressCancel: function () {
                that.getView().getModel("RepresentLocalMDL").setProperty("/RepresentationReason", "");

                //reset items of Attachment
                var oUploadCollection = that.getView().byId("UploadCollection");
                oUploadCollection.removeAllItems();
                var oModel = that.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                oModelData.Attachments = [];
            },

            //Sections
            onChangeSection: function (oEvent) {
                var a = "";
                var oTitle = oEvent.getParameters().section._sInternalTitle;
                if (oTitle == "Representation Request" || oTitle == "REPRESENTATION REQUEST") {
                    if (this.getView().getModel("RepresentLocalMDL").getProperty("/TransferOrder") == "") {
                        that.getView().byId("idBtnSubmit").setVisible(false);
                        that.getView().byId("idBtnCancel").setVisible(false);
                        sap.m.MessageBox.error("No request is pending for representation");
                    } else {
                        this.getView().byId("idBtnSubmit").setVisible(true);
                        this.getView().byId("idBtnCancel").setVisible(true);
                    }
                }
                var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                if (isIOS && oTitle == "History" || isIOS && oTitle == "HISTORY") {
                    that.getView().byId("idFooterToolbar").setVisible(false);
                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show();

                    // if (sOthersPerrn !== "") { //OtherPernr
                    oBackEndModel.read("/RepresentSet(RequestId='" + a + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                        urlParameters: {
                            "$expand": "History"
                        },
                        success: (this._fGetHistoryListSuccess),
                        error: (this._fBackEndInvocationError)
                    });
                }
                if (oTitle == "History" || oTitle == "HISTORY") {
                    this.getView().byId("idBtnSubmit").setVisible(false);
                    this.getView().byId("idBtnCancel").setVisible(false);

                    var oBackEndModel = this.getOwnerComponent().getModel();
                    sap.ui.core.BusyIndicator.show();

                    // if (sOthersPerrn !== "") { //OtherPernr
                    oBackEndModel.read("/RepresentSet(RequestId='" + a + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                        urlParameters: {
                            "$expand": "History"
                        },
                        success: (this._fGetHistoryListSuccess),
                        error: (this._fBackEndInvocationError)
                    });
                    // } else { //Pernr
                    //     oBackEndModel.read("/RepresentSet(RequestId='" + a + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                    //         urlParameters: {
                    //             "$expand": "History"
                    //         },
                    //         success: (this._fGetHistoryListSuccess),
                    //         error: (this._fBackEndInvocationError)
                    //     });
                    // }

                }

            },

            _fGetHistoryListSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("HistoryModel").setData(oData.History.results);
                that.getView().getModel("HistoryModel").updateBindings();
            },

            //Other Pernr Logic (internal function)
            _fnDisplayOtherPernr: function (otherUser) {
                if (otherUser.trim() !== "") {
                    sOthersPerrn = otherUser;
                    this.getView().byId("idOthersSwitchUserBtn").setType("Emphasized");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Transparent");
                    this.resetPageData();
                } else {
                    MessageToast.show("Enter Employee Number");
                }
            },

            onPressSelfUser: function (oEvent) {
                if (oEvent.getSource().getType() !== "Emphasized") {
                    sOthersPerrn = "";
                    // oGlobalModel = this.getView().getModel("oGlobalModel");
                    // this.getView().getModel("oGlobalModel").setProperty("/OtherPernr", sOthersPerrn);
                    this.getView().byId("idOthersSwitchUserBtn").setType("Transparent");
                    this.getView().byId("idSelfSwitchUserBtn").setType("Emphasized");
                    this.resetPageData();
                } else {
                    MessageToast.show("Already in self mode");
                }
            },

            resetPageData: function () {
                var b = "";
                var oBackEndModel = this.getOwnerComponent().getModel();
                sap.ui.core.BusyIndicator.show();
                oBackEndModel.read("/RepresentSet(RequestId='" + b + "',Pernr='" + sPernr + "',OtherPernr='" + sOthersPerrn + "')", {
                    urlParameters: {
                        "$expand": "History"
                    },
                    success: (this._fGetRepresentHeaderSuccess),
                    error: (this._fBackEndInvocationError)
                });
            }
        });
    });
