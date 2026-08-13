sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageBox",
    "zpensionapprover/model/formatter",

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, Filter, FilterOperator, MessageBox, formatter) {
        "use strict";
        var that, oDataModel, oModel, Pernr, ReqId, oHistoryModel, oTabModel,oServiceModel;

        return Controller.extend("zpensionapprover.controller.RetireeCom", {
            formatter: formatter,

            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute("RetireeCom").attachPatternMatched(this.onObjectMatched, this);
                that = this;
            },

            onObjectMatched: function (oEvent) {

                ReqId = oEvent.getParameter('arguments').RequestId;
                Pernr = Number(oEvent.getParameter('arguments').PfNo).toString();


                oDataModel = new sap.ui.model.json.JSONModel();
                that.getView().setModel(oDataModel, "oDataModel");
                oDataModel.setDefaultBindingMode("TwoWay");

                oHistoryModel = new sap.ui.model.json.JSONModel();
                that.getView().setModel(oHistoryModel, "oHistoryModel");
                oHistoryModel.setDefaultBindingMode("TwoWay");

                oTabModel = new sap.ui.model.json.JSONModel();
                that.getView().setModel(oTabModel, "oTabModel");
                oTabModel.setDefaultBindingMode("TwoWay");

                that.oDataFetch();

                // Attachment Model
                var obj = {
                    "Attachments": []
                };
                var oModel = new JSONModel(obj);
                this.getView().setModel(oModel, "ProjectData");
                oServiceModel = this.getOwnerComponent().getModel("RetireeComData");
            },

            //Function for main read call.(MAIN GET CALL)
            oDataFetch: function () {

                var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");
                sap.ui.core.BusyIndicator.show(0);

                oBackEndModel.read("/CommutationSet(Reqid='" + ReqId + "',Pernr='')", {
                    urlParameters: {
                        "$expand": "Attachments"
                    },
                    success: (this.getDetailsSuccess),
                    error: (this._fBackEndInvocationError)
                });
            },

            getDetailsSuccess: function (oData) {
                that.getView().getModel("oDataModel").setData(oData);
                that.getView().getModel("oTabModel").setData(oData.Attachments.results[0]);
                sap.ui.core.BusyIndicator.hide();

                that.getView().getModel("ProjectData").setData([]);

            },

            //Change event fn on tab selection
            onChangeSection: function (oEvent) {
                var oTitle = oEvent.getParameters().section._sInternalTitle;

                if (oTitle == "Retiree Commutation" || oTitle == "RETIREE COMMUTATION") {
                    this.getView().byId("idApprove").setVisible(true);
                    this.getView().byId("idReject").setVisible(true);
                    that.oDataFetch();
                }

                if (oTitle == "Claim History" || oTitle == "CLAIM HISTORY") {
                    this.getView().byId("idApprove").setVisible(false);
                    this.getView().byId("idReject").setVisible(false);
                    // sflag = "REQHIS";
                    var aFilters = [];
                    aFilters.push(new sap.ui.model.Filter("Pernr", sap.ui.model.FilterOperator.EQ, Pernr));
                    // aFilters.push(new sap.ui.model.Filter("ScreenType", sap.ui.model.FilterOperator.EQ, sflag));

                    var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");
                    sap.ui.core.BusyIndicator.show(0);

                    //Claim History Table - Read call
                    oBackEndModel.read("/CommutationSet()", {

                        filters: aFilters,
                        success: (this._fGetClaimHisTSuccess),
                        error: (this._fBackEndInvocationError)
                    });
                }
            },

            //Success fn for history table
            _fGetClaimHisTSuccess: function (oData) {
                sap.ui.core.BusyIndicator.hide();
                that.getView().getModel("oHistoryModel").setData(oData.results);
                that.getView().getModel("oHistoryModel").updateBindings();
            },

            onPressBack: function () {
                this.getOwnerComponent().getRouter().navTo("View1");
            },

            onPressFileLink: function () {
                var obj = that.getView().getModel("oTabModel").getData();
                // window.open(obj.Uri);
                var Media = obj.__metadata.media_src;
                var sMedia = Media.substring(Media.indexOf("/sap/"), Media.length);
                window.open(sMedia);

            },

            //Date format
            dateForSap: function (exFormatDate) {
                if (exFormatDate !== undefined) {
                    var inDate = new Date(exFormatDate)
                    if (inDate.getFullYear() !== 1970) {

                        var tdDt = new Date(inDate);
                        var h = tdDt.getUTCHours();
                        var min = tdDt.getUTCMinutes() + 1;
                        var sec = tdDt.getUTCSeconds() + 1;

                        var uDtYyyy = '';
                        var year = '';
                        var mth = '';
                        var day = '';
                        var month = '';
                        var fDay = '';
                        year = tdDt.getFullYear();
                        mth = tdDt.getMonth();
                        day = tdDt.getDate();

                        if (mth < 10) {
                            month = (+(mth) + 1);
                            if (month < 10) {
                                month = "0" + month;
                            }
                        } else
                            month = "" + (+(mth) + 1);
                        if (day < 10)
                            fDay = '0' + day;
                        else
                            fDay = "" + day;
                        uDtYyyy = year + "-" + month + "-" + fDay;
                        var outDate = uDtYyyy + "T" + h + ":" + min + ":" + sec;
                        return outDate;
                    }
                }
            },

            //Payload Attachment
            onAttachmentPress: function (oEvent) {
                var fileContent = oEvent.getParameter("files")[0] && oEvent.getParameter("files")[0];
                // oEvent.getSource().removeAllItems(); //Not allowing multiple file upload

                var oUploadCollection = oEvent.getSource();
                // Header Token
                var oCustomerHeaderToken = new sap.m.UploadCollectionParameter({
                    name: "x-csrf-token",
                    value: "securityTokenFromModel"
                });
                oUploadCollection.addHeaderParameter(oCustomerHeaderToken);
                //  MessageToast.show("Event change triggered");
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();

                var obj = {
                    "FileContent": fileContent,
                    "FileID": Math.floor(Math.random() * 143143),
                };
                oModelData.Attachments = []; //Not allowing multiple file upload
                oModelData.Attachments.push(obj);
            },

            onStartUpload: function (oEvent) {
                var oUploadCollection = this.getView().byId("idUploadMedCer");
                var cFiles = oUploadCollection.getItems().length;
                var uploadInfo = cFiles + " file(s)";

                var UI_items = oUploadCollection.getItems();
                var oModelData = this.getView().getModel("ProjectData").getData();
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
                }
            },

            onBeforeUploadStarts: function (oEvent) {
                var oModel = this.getView().getModel("ProjectData");
                var oModelData = oModel.getData();
                var iLength = oModelData.Attachments.length;
                for (var k = 0; k < iLength; k++) {
                    var p = 0;
                    // Header Slug
                    var oCustomerHeaderSlug = new sap.m.UploadCollectionParameter({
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

                    this.slug = Pernr + "|" + ReqId + "|" + oModelData.Attachments[k].FileContent.name;
                    var e = {
                        "x-csrf-token": this.token,
                        slug: this.slug
                    };
                    sap.ui.core.BusyIndicator.show(0);
                    jQuery.ajax({
                        type: "POST",
                        url: oServiceModel.sServiceUrl + "/AttachmentSet",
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
                            }
                        },
                        error: function (e) {
                            sap.ui.core.BusyIndicator.hide();
                            // var o = new DOMParser;
                            // var a = o.parseFromString(e.responseText, "application/xml");
                            // MessageToast.show(a.documentElement.textContent);
                            // that.getView().getModel("ProjectData").refresh(true);
                        }
                    })
                }
            },


            
            //Different functions based on upload collection.
            onAttachItemOpen: function (oEvent) {
                var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
                // window.open(obj.Uri);
                var Media = obj.__metadata.media_src;
                var sMedia = Media.substring(Media.indexOf("/sap/"), Media.length);
                window.open(sMedia);
            },

            //Delete Files from Attachment
            onDeleteFileItem: function (oEvent) {
                if (oDataModel.oData.Attachments.results.length > 0) {
                    for (var i = 0; i < oDataModel.oData.Attachments.results.length; i++) {
                        if (oDataModel.oData.Attachments.results[i].FileName == oEvent.getSource().getFileName()) {
                            oDataModel.oData.Attachments.results.splice(i, 1);
                        }
                    }
                }
                oDataModel.refresh();
                oDataModel.updateBindings()
            },

            onPressSubmit: function (oEvent) {

                var dataModel = this.getView().getModel("oDataModel");
                var jModel = new sap.ui.model.json.JSONModel();
                var Data = dataModel.getData();
                Data = dataModel.getJSON();
                jModel.setJSON(Data);

                delete jModel.oData.Attachments;
                delete jModel.oData.History;
                // oDataModel.refresh();
                // oDataModel.updateBindings();

                jModel.oData.DateOfBirth = this.dateForSap(new Date(jModel.oData.DateOfBirth));
                jModel.oData.ReqDate = this.dateForSap(new Date(jModel.oData.ReqDate));


                this.submitFlag;

                if (oEvent.getSource().mProperties.text === "Approve") {
                    this.submitFlag = "A"
                    jModel.oData.ReqStatus = "A"
                }
                else if (oEvent.getSource().mProperties.text === "Reject") {
                    this.submitFlag = "R"
                    jModel.oData.ReqStatus = "R"
                }

                var oBackEndModel = this.getOwnerComponent().getModel("RetireeComData");
                oBackEndModel.setUseBatch(false);

                //If Approved
                if (that.submitFlag === "A") {
                    sap.ui.core.BusyIndicator.show(0);
                    oBackEndModel.update("/CommutationSet(Reqid='" + ReqId + "',Pernr='" + Pernr + "')", jModel.oData, {
                        success: function (oData, response) {
                            sap.ui.core.BusyIndicator.hide();
                            if (response.statusCode == "204") {
                                that.onStartUpload(); // upload doc
                                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
                                sap.m.MessageBox.success("Case Filed has been Approved Successfully", {
                                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                                    title: "Success",
                                    actions: [sap.m.MessageBox.Action.OK],
                                    onClose: function () {
                                        that.onPressBack();
                                    }
                                });
                            }
                            else {
                                var sMsg = "Error occured at backend: unable to update";
                                sap.m.MessageBox.error(sMsg, {
                                    title: "Error"
                                });
                            }
                        }.bind(this),
                        error: (that._fBackEndInvocationError)
                    });
                }

                //If Rejected
                else if (that.submitFlag === "R") {
                    sap.ui.core.BusyIndicator.show(0);
                    oBackEndModel.update("/CommutationSet(Reqid='" + ReqId + "',Pernr='" + Pernr + "')", jModel.oData, {
                        success: function (oData, response) {
                            sap.ui.core.BusyIndicator.hide();
                            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
                            sap.m.MessageBox.information("Case Filed has been Rejected Successfully"
                                , {
                                    styleClass: bCompact ? "sapUiSizeCompact" : "",
                                    title: "Error",
                                    actions: [sap.m.MessageBox.Action.OK],
                                    onClose: function () {
                                        that.onPressBack();
                                    }
                                });
                        }.bind(this),
                        error: (that._fBackEndInvocationError)
                    });
                }
            },

            _fBackEndInvocationError: function (oData, response) {
                sap.ui.core.BusyIndicator.hide();
                var sMsg;
                if (JSON.parse(oData.responseText).error.innererror.errordetails.length > 0) {
                    sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
                } else {
                    sMsg = oData.responseText;
                }
                sap.m.MessageBox.error(sMsg);
            }


        });
    });

