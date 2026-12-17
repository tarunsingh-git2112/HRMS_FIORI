sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/UploadCollectionParameter",
    "sap/m/MessageBox",
    "sap/m/MessageToast"

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, UploadCollectionParameter, MessageBox, MessageToast) {
        "use strict";

        var that,
            iLoginPernr,
            iSwitchUserPernr,
            sReqId,
            oBackEndModel,
            oViewModel,
            oPLExitDetailsMDL,
            sPernr;

        return Controller.extend("zbplencashexit.controller.View1", {
            onInit: function () {
                that = this;
                that.getOwnerComponent().getRouter().getRoute("View1").attachPatternMatched(that.onObjectMatched, that);
            },

            onObjectMatched: function (oEvent) {
                // URL Restrictions for out of BOM Network
                var url = window.location.href.split('#')[0];
                if ((sap.ui.Device.system.phone) && (url.includes("testbomhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.phone) && (url.includes("bomstaffhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.desktop) && (url.includes("testbomhrms.bankofmaharashtra.in")) || (sap.ui.Device.system.desktop) && (url.includes("bomstaffhrms.bankofmaharashtra.in"))) {
                    sap.m.MessageBox.error("Application can only be accessible within BOM network !", {
                        title: "Error",
                    });
                    this.getView().byId("idSwitchUserBtn").setVisible(false);
                    this.getView().byId("idSelfUserBtn").setVisible(false);
                    this.getView().byId("idSubmit").setVisible(false);
                    return;
                }
                var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
                iLoginPernr = fnGetuser.substring(2, 7);
                 //iLoginPernr = "16415";
                // iLoginPernr="35646";
                 //iLoginPernr = "33343";
                iLoginPernr = "32236";

                iSwitchUserPernr = "";
                sReqId = "";

                //Attachment
                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "AttachData");

                oBackEndModel = that.getOwnerComponent().getModel();

                oViewModel = new JSONModel({
                    busyPage: false,
                    BtnVisible: false
                });
                that.getView().setModel(oViewModel, "ViewModel");

                oPLExitDetailsMDL = new JSONModel([]);
                that.getView().setModel(oPLExitDetailsMDL, "PLExitDetailsMDL");

                that.fnGetDetails(iLoginPernr, iSwitchUserPernr);
            },

            fnGetDetails: async function (iPernr1, iPernr2) {
                oViewModel.setProperty("/busyPage", true);
                await new Promise((resolve, reject) => {
                    oBackEndModel.read("/PlencashSet(Reqid='',Pernr='" + iPernr1 + "',OtherPernr='" + iPernr2 + "')", {
                        success: function (oData, response) {
                            console.log("Original Pernr from Backend:", oData.Pernr);
                            oPLExitDetailsMDL.setData(oData);
                            sPernr = oData.Pernr.slice(3);
                            console.log("sPernr after slice(3):", sPernr);
                            if (oData.RFlag == "X") {
                                that.getView().byId("idNote").setVisible(true);
                            } else {
                                that.getView().byId("idNote").setVisible(false);
                            }
                            oViewModel.setProperty("/BtnVisible", true);
                            oViewModel.setProperty("/busyPage", false);
                            return resolve(oData);
                        },
                        error: function (error, response) {
                            sap.m.MessageBox.error(JSON.parse(error.responseText).error.message.value);
                            oViewModel.setProperty("/busyPage", false);
                            return reject(error);
                        }
                    })
                });
            },

            // Attachment
            onAttachmentPress: function (oEvent) {
                var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
                // oEvent.getSource().removeAllItems(); //Not allowing multiple file upload

                var oUploadCollection = oEvent.getSource();
                // Header Token
                var oCustomerHeaderToken = new UploadCollectionParameter({
                    name: "x-csrf-token",
                    value: "securityTokenFromModel"
                });
                oUploadCollection.addHeaderParameter(oCustomerHeaderToken);
                //  MessageToast.show("Event change triggered");
                var oModel = this.getView().getModel("AttachData");
                var oModelData = oModel.getData();

                var obj = {
                    "FileContent": fileContent,
                    "FileID": Math.floor(Math.random() * 143143)
                };
                // oModelData.Attachments = []; //Not allowing multiple file upload
                oModelData.Attachments.push(obj);
            },

            onFileDeleted: function (oEvent) {
                MessageToast.show("Event fileDeleted triggered");
            },

            //File length exceeds
            onFilenameLengthExceed: function () {
                MessageToast.show("Maximum characters of length 50 is allowed for file name");
            },

            onStartUpload: function (oEvent) {

                var oUploadCollection = this.getView().byId("UploadCollection");
                var cFiles = oUploadCollection.getItems().length;
                var uploadInfo = cFiles + " file(s)";

                var UI_items = oUploadCollection.getItems();
                var oModelData = this.getView().getModel("AttachData").getData();
                if (oModelData.Attachments.length > 0) {
                    for (var i = 0; i < oModelData.Attachments.length; i++) {
                        var attachFound = false;
                        var oModelData_fileName = oModelData.Attachments[i].FileContent.name;
                        for (var j = 0; j < UI_items.length; j++) {
                            if (oModelData.Attachments[i].FileContent.name == UI_items[j].getFileName()) {
                                attachFound = true;
                            }
                        }
                        if (attachFound == false) {
                            oModelData.Attachments.splice(i, 1);
                            // i = -1; //should always start the first for-loop from i=0, if an item unmatches and removed
                        }
                    }
                }

                if (cFiles > 0) {
                    oUploadCollection.upload();
                    //MessageToast.show("Method Upload is called (" + uploadInfo + ")");
                    // MessageBox.information("Uploaded " + uploadInfo);
                }
            },

            onBeforeUploadStarts: function (oEvent) {

                var oModel = this.getView().getModel("AttachData");
                var oModelData = oModel.getData();
                var iLength = oModelData.Attachments.length;
                for (var k = 0; k < iLength; k++) {
                    var p = 0;
                    // Header Slug
                    var oCustomerHeaderSlug = new UploadCollectionParameter({
                        name: "slug",
                        value: oEvent.getParameter("fileName")
                    });
                    oEvent.getParameters().addHeaderParameter(oCustomerHeaderSlug);
                    var that = this;
                    var i = this.getView().getModel();
                    var c = new sap.m.UploadCollectionParameter({
                        name: "x-csrf-token",
                        value: i.getSecurityToken()
                    });
                    this.token = c.getProperty("value");

                    this.slug = sPernr + "|" + sReqId + "|" + oModelData.Attachments[k].FileContent.name;
                    // DEBUG LOGS
                    console.log("Slug:", this.slug);
console.log("ReqId:", sReqId);
console.log("Pernr:", sPernr);
console.log("File Name:", oModelData.Attachments[k].FileContent.name);

// ====================

                    var e = {
                        "x-csrf-token": this.token,
                        slug: this.slug
                    };
                    // ===== ADD HERE =====

console.log("Headers:", e);
console.log("Service URL:", oBackEndModel.sServiceUrl + "/AttachmentSet");
console.log("File Type:", oModelData.Attachments[k].FileContent.type);
console.log("File Object:", oModelData.Attachments[k].FileContent);

// ====================
                    sap.ui.core.BusyIndicator.show(0);
                    jQuery.ajax({
                        type: "POST",
                        url: oBackEndModel.sServiceUrl + "/AttachmentSet",
                        headers: e,
                        cache: false,
                        contentType: false,
                        processData: false,
                        data: oModelData.Attachments[k].FileContent,
                        async: true,
                        success: function (e) {
                            p++;
                            if (iLength === p) {
                                sap.ui.core.BusyIndicator.hide();
                                oModelData.Attachments = [];
                                // MessageToast.show("Uploaded successfully");
                            }
                        },
                        
                        error: function (e) {
                            sap.ui.core.BusyIndicator.hide();
                            var o = new DOMParser;
                            var a = o.parseFromString(e.responseText, "application/xml");
                            //sap.m.MessageToast.show(a.documentElement.textContent);
                            //d.getView().getModel("ProjectData").getData().Description = "";
                            that.getView().getModel("AttachData").refresh(true);
                        }
                    })
                }
            },

            onUploadComplete: function (oEvent) {

                var sUploadedFileName = oEvent.getParameter("files")[0].fileName;
                setTimeout(function () {
                    var oUploadCollection = this.getView().byId("UploadCollection");

                    for (var i = 0; i < oUploadCollection.getItems().length; i++) {
                        if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
                            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
                            break;
                        }
                    }

                }.bind(this), 8000);
            },

            onSelectChange: function (oEvent) {
                var oUploadCollection = this.getView().byId("UploadCollection");
                oUploadCollection.setShowSeparators(oEvent.getParameters().selectedItem.getProperty("key"));
            },

            onPressSubmit: function () {
                oViewModel.setProperty("/BtnVisible", false);
                oViewModel.setProperty("/busyPage", true);

                if (oPLExitDetailsMDL.oData.ModeOfExit == "" || oPLExitDetailsMDL.oData.DateOfExit == null || oPLExitDetailsMDL.oData.PlQuota < 0 || (that.getView().byId("idCBox").getSelected() === false) || (that.getView().byId("idCBox1").getSelected() === false)) {
                    sap.m.MessageBox.error("Mode of Exit, Date of Exit, PL Balance and Tick the check box to submit the request!");
                    oViewModel.setProperty("/busyPage", false);
                    oViewModel.setProperty("/BtnVisible", true);
                    return;
                }

                //Generate Req ID
                var oDateTime = new Date();
                var oFormatDate = sap.ui.core.format.DateFormat.getDateTimeInstance({
                    pattern: "yyyyMMddHHmmss",
                });
                var oDateTime1 = oFormatDate.format(oDateTime);

                if (iSwitchUserPernr !== "") {
                    sReqId = "PLEXT" + oDateTime1 + iSwitchUserPernr;
                } else {
                    sReqId = "PLEXT" + oDateTime1 + iLoginPernr;
                }

                var oPayload = {};
                oPayload = oPLExitDetailsMDL.oData;
                oPayload.Reqid = sReqId;
                oPayload.Pernr = iLoginPernr;
                oPayload.OtherPernr = iSwitchUserPernr;
                oPayload.ClaimStatus = "P";
                oPayload.ClaimDate = new Date();

                if (that.getView().byId("idCBox1").getSelected() === true) {
                    oPayload.AttendanceFlag = 'X';
                } else {
                    oPayload.AttendanceFlag = '';
                }
                 console.log("Generated ReqId:", sReqId);
console.log("Payload:", oPayload);
                oBackEndModel.setUseBatch(true);
                oBackEndModel.create("/PlencashSet()", oPayload, {
                    success: function (oData, response) {
                        oViewModel.setProperty("/busyPage", false);
                        if (response.statusCode == "201") {
                            that.onStartUpload(); //upload Attachment 

                            sap.m.MessageBox.success("PL Encashment on Exit Request is submitted successfully!", {
                                onClose: function () {
                                    oViewModel.setProperty("/BtnVisible", false);
                                    //Navigate back to shell (13.10.2023)
                                    var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
                                    oCrossAppNavigator.toExternal({
                                        target: { semanticObject: "#" }
                                    });
                                }
                            });
                        }
                    },
                    error: (that._fBackEndInvocationError)
                });
            },

            //Error call fn
            _fBackEndInvocationError: function (oData, response) {

                oViewModel.setProperty("/busyPage", false);
                oViewModel.setProperty("/BtnVisible", true);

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
            },

            onPressSwitchUser: function () {
                if (!that.SwitchUser) {
                    that.SwitchUser = sap.ui.xmlfragment("SwitchUser",
                        "zbplencashexit.fragment.SwitchUser", that);
                    that.getView().addDependent(that.SwitchUser);
                }
                that.SwitchUser.open();
                that.getView().byId("idSwitchUserBtn").setType("Emphasized");
                that.getView().byId("idSelfUserBtn").setType("Transparent");
            },

            onPressSwitchUserValueHelp: function () {
                if (!that.ValueHelp) {
                    that.ValueHelp = sap.ui.xmlfragment("ValueHelp",
                        "zbplencashexit.fragment.ValueHelpDialogFilterbarWithSuggestions", that);
                    that.getView().addDependent(that.ValueHelp);
                }
                that.ValueHelp.open();

                that.oValueHelpModel = that.getOwnerComponent().getModel("ValueHelpData");
                iSwitchUserPernr = sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").getValue();
                if (iSwitchUserPernr == "") {
                    iSwitchUserPernr = "*";
                }
                var uri = "(p_pernr='" + iSwitchUserPernr + "',p_branch='N',p_ZZONE='N')/Set";
                that.ValueHelp.setModel(that.oValueHelpModel);
                sap.ui.core.Fragment.byId("ValueHelp", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("ValueHelp", "template").clone(),
                    templateShareable: false,
                });

            },

            onPressPernr: function (oEvent) {
                sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").setValue(oEvent.getSource().getBindingContext().getProperty("PERNR"));
                that.ValueHelp.destroy();
                that.ValueHelp = null;
            },

            onSearchPernr: function (oEvent) {
                var sSearchedPernr = oEvent.mParameters.query;
                iSwitchUserPernr = sSearchedPernr;
                if (iSwitchUserPernr == "") {
                    iSwitchUserPernr = "*";
                }
                var uri = "(p_pernr='" + iSwitchUserPernr + "',p_branch='N',p_ZZONE='N')/Set";
                that.ValueHelp.setModel(that.oValueHelpModel);
                sap.ui.core.Fragment.byId("ValueHelp", "idtable").bindItems({
                    path: '/ZCDS_C_HR_PERNR_F4' + uri,
                    template: sap.ui.core.Fragment.byId("ValueHelp", "template").clone(),
                    templateShareable: false,
                });
            },

            onPressCancelValueHelp: function () {
                that.ValueHelp.destroy();
                that.ValueHelp = null;
            },

            onChangeSwitchUserPernr: function (oEvent) {
                var sEnteredPernr = oEvent.mParameters.value;
                iSwitchUserPernr = sEnteredPernr;
            },

            onPressOKSwitchUser: function () {
                iSwitchUserPernr = sap.ui.core.Fragment.byId("SwitchUser", "idSwitchUserPernr").getValue();
                that.SwitchUser.destroy();
                that.SwitchUser = null;
                if (iSwitchUserPernr !== "") {
                    that.getView().byId("idSwitchUserBtn").setType("Emphasized");
                    that.getView().byId("idSelfUserBtn").setType("Transparent");
                    that.fnGetDetails(iLoginPernr, iSwitchUserPernr);
                } else {
                    sap.m.MessageToast.show("Enter Employee Number");
                }
            },

            onPressCancelSwitchUser: function () {
                that.SwitchUser.destroy();
                that.SwitchUser = null;
            },

            onPressSelfUser: async function (oEvent) {
                if (oEvent.getSource().getType() !== "Emphasized") {
                    iSwitchUserPernr = "";
                    that.fnGetDetails(iLoginPernr, iSwitchUserPernr);
                    that.getView().byId("idSelfUserBtn").setType("Emphasized");
                    that.getView().byId("idSwitchUserBtn").setType("Transparent");
                } else {
                    sap.m.MessageToast.show("Already in self mode");
                }
            },


        });
    });
