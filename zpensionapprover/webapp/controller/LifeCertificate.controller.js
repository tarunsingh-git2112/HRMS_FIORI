var that, excelContent = [], pernr, sReqId, oUser, Submitted = 0, OtherPernr;
sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/Dialog",
  "sap/m/Label",
  "sap/m/Text",
  "sap/m/Input",
  "sap/m/Button",
  "sap/m/library",
  "sap/m/UploadCollectionParameter",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/m/TextArea"
],
	/**
	 * @param {typeof sap.ui.core.mvc.Controller} Controller
	 */
  function (Controller, JSONModel, MessageBox, PerId,Dialog, Label, Text, Input, Button, MobileLibrary, UploadCollectionParameter, Filter, FilterOperator,TextArea) {
    "use strict";
    var that, PensionLocalMDL, oPensionTypeModel, oGlobalModel, excelContent = [];
    return Controller.extend("zpensionapprover.controller.LifeCertificate", {
        onInit: function () {

            this.getOwnerComponent().getRouter().getRoute('LifeCertificate').attachPatternMatched(this._onObjectMatched, this);   
           
        },
        _onObjectMatched :function(oEvent){
            var that = this;
            sap.ui.core.BusyIndicator.show();

            var PLocalMDL = new sap.ui.model.json.JSONModel();
            PLocalMDL.setData([]);
            this.getView().setModel(PLocalMDL, "PLocalMDL");

            
            var AttachModel = new sap.ui.model.json.JSONModel();
            AttachModel.setData([]);
            this.getView().setModel(AttachModel, "AttachModel");

            this.Headerdata = [];
            var ReqId = oEvent.getParameter('arguments').RequestId.split("-")[0];
            var oPensionType = oEvent.getParameter('arguments').RequestId.split("-")[1];
           
            // var ReqId = "PEN2022030809502323933";
            var PerId = Number(oEvent.getParameter('arguments').PfNo).toString();
            // var PerId = "10331";
            this.getView().getModel("LifeModel").read("/LifeSet(Pernr='" + PerId + "',RequestId='" + ReqId + "')", {
                urlParameters: {
                    "$expand": "AttachmentSet"
                },
                // 10331
                success: function (oData, response) {
                   debugger;
                   sap.ui.core.BusyIndicator.hide();
                    this.Headerdata.push(oData);
                    this.getView().getModel("PLocalMDL").setData(oData);
                    this.getView().getModel("AttachModel").setData(oData.AttachmentSet.results); 
                    this.getView().byId("idName").setValue(oData.Name);
                    this.getView().byId("idBranch").setValue(oData.BrName+"("+ oData.BrCode +")")
                    if( this.getView().getModel("AttachModel").getData().length === 0){
                        this.getView().byId("UploadCollection").setVisible(false);
                    }else{
                        this.getView().byId("UploadCollection").setVisible(true);
                    }
                   var subtype = this.getView().byId("rbg2");
                    var idLcMode = this.getView().byId("idLcMode");
                    if(oData.SUBTY === "0001"){
                        subtype.setSelectedIndex(0);
                    }else if(oData.SUBTY === "0002"){
                        subtype.setSelectedIndex(1);
                    }
                    if(oData.SubMode === "JEEVAN PRAMAN")
                    {
                        idLcMode.setSelectedKey("JEEVAN PRAMAN"); 
                    }
                    else if(oData.SubMode === "MANUAL SUBMISSION")
                    {
                        idLcMode.setSelectedKey("MANUAL SUBMISSION"); 
                    }
                    if(oData.SUBTY === "0001" && oData.SubMode === "JEEVAN PRAMAN"){
                       this.getView().byId("idJeevan").setVisible(true);
                       this.getView().byId("idManualDetails").setVisible(false);
                       this.getView().byId("idManualSubmission").setVisible(false);
                       this.getView().byId("idGuardianDetails").setVisible(false);
                       this.getView().byId("idjpStartDate").setValue(this.dateFormat(oData.FromDate));
                       this.getView().byId("idjpEndDate").setValue(this.dateFormat(oData.ToDate));
                       this.getView().byId("idjpLcSubDate").setValue(this.dateFormat(oData.SubDate));
                       this.getView().byId("idjpRefNum").setValue(oData.ReferenceNo);
                    }
                    else if(oData.SUBTY === "0001" && oData.SubMode === "MANUAL SUBMISSION"){
                        this.getView().byId("idJeevan").setVisible(false);
                        this.getView().byId("idManualDetails").setVisible(true);
                        this.getView().byId("idManualSubmission").setVisible(false);
                        this.getView().byId("idGuardianDetails").setVisible(false);
                        this.getView().byId("idManSubStartDate").setValue(this.dateFormat(oData.FromDate));
                        this.getView().byId("idManSubEndDate").setValue(this.dateFormat(oData.ToDate));
                        this.getView().byId("idManSubLcSubDate").setValue(this.dateFormat(oData.SubDate));
                        this.getView().byId("idBranchCode").setValue(oData.BrCode);
                        this.getView().byId("idBranchName").setValue(oData.BrName);
                        this.getView().byId("idOfficePFNo").setValue(oData.OffpfNo);
                        this.getView().byId("idOfficeName").setValue(oData.OffName);
                        this.getView().byId("idRemarks").setValue(oData.OffRemarks);
                    }
                    else if(oData.SUBTY === "0002" && oData.SubMode === "JEEVAN PRAMAN"){
                        this.getView().byId("idJeevan").setVisible(false);
                        this.getView().byId("idManualDetails").setVisible(false);
                        this.getView().byId("idManualSubmission").setVisible(true);
                        this.getView().byId("idManStartDate").setValue(this.dateFormat(oData.FromDate));
                        this.getView().byId("idManEndDate").setValue(this.dateFormat(oData.ToDate));
                        this.getView().byId("idManLcSubDate").setValue(this.dateFormat(oData.SubDate));
                        this.getView().byId("idDob").setValue(this.dateFormat(oData.NomDOB));
                        this.getView().byId("idNomName").setValue(oData.NomName);
                        this.getView().byId("idNomAAdhar").setValue(oData.NomAdhaarno);
                        this.getView().byId("idRelationPens").setValue(oData.PensionRelt);
                        this.getView().byId("idManRefNum").setValue(oData.ReferenceNo);
                        if(oData.IsMinor ==="YES"){
                            this.getView().byId("idNominee").setSelectedIndex(0);
                            this.getView().byId("idGuardianDetails").setVisible(true);
                        }else if(oData.IsMinor ==="NO"){
                            this.getView().byId("idNominee").setSelectedIndex(1);
                            this.getView().byId("idGuardianDetails").setVisible(false);
                        }else{
                            this.getView().byId("idNominee").setSelectedIndex(2);
                        }
                        this.getView().byId("idGuardName").setValue(oData.GurName);
                        this.getView().byId("idGuarRelation").setValue(oData.GurRel);
                        this.getView().byId("idGuardAadharNum").setValue(oData.GurAadhar);
                        this.getView().byId("idGuardContNum").setValue(oData.GurContact);
                    }
                    else if(oData.SUBTY === "0002" && oData.SubMode === "MANUAL SUBMISSION"){
                        this.getView().byId("idJeevan").setVisible(false);
                        this.getView().byId("idManualDetails").setVisible(true);
                        this.getView().byId("idManualSubmission").setVisible(false);
                        this.getView().byId("idGuardianDetails").setVisible(false);
                        this.getView().byId("idBranchCode").setValue(oData.BrCode);
                        this.getView().byId("idBranchName").setValue(oData.BrName);
                        this.getView().byId("idOfficePFNo").setValue(oData.OffpfNo);
                        this.getView().byId("idOfficeName").setValue(oData.OffName);
                        this.getView().byId("idRemarks").setValue(oData.OffRemarks);
                        this.getView().byId("idManSubStartDate").setValue(this.dateFormat(oData.FromDate));
                        this.getView().byId("idManSubEndDate").setValue(this.dateFormat(oData.ToDate));
                        this.getView().byId("idManSubLcSubDate").setValue(this.dateFormat(oData.SubDate));
                    }
                }.bind(this),
                error: function (error, response) {
                    sap.ui.core.BusyIndicator.hide();
                    var  data = JSON.parse(error.responseText);
                    var msg = data.error.message.value;
                    sap.m.MessageBox.error(
                      ReqId +" - "+ msg, {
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
        onPressAppr:function(){
            var value ="A";
          this.onUpdatedata(value);

         },
         onUpdatedata: function (value) {
            var that = this;    
          sap.ui.core.BusyIndicator.show();
          this.getView().byId("idBtnApprove").setEnabled(false); 
          var requestBody = {};
          requestBody.SUBTY = this.Headerdata[0].SUBTY;
          requestBody.STEXT = this.Headerdata[0].STEXT;
          requestBody.RequestId = this.Headerdata[0].RequestId ;
          requestBody.Pernr = this.Headerdata[0].Pernr;
          requestBody.RequestedByPernr  = this.Headerdata[0].RequestedByPernr;
          requestBody.SubDate = this.Headerdata[0].SubDate;
          requestBody.FromDate = this.Headerdata[0].FromDate; 
          requestBody.ToDate = this.Headerdata[0].ToDate;
          requestBody.SubMode = this.Headerdata[0].SubMode;     
          requestBody.ReferenceNo =this.Headerdata[0].ReferenceNo;     
          requestBody.BrCode = this.Headerdata[0].BrCode ;
          requestBody.BrName = this.Headerdata[0].BrName;
          requestBody.Name = this.Headerdata[0].Name;
          requestBody.OffpfNo  = this.Headerdata[0].OffpfNo;
          requestBody.OffName = this.Headerdata[0].OffName;
          requestBody.OffRemarks = this.Headerdata[0].OffRemarks; 
          requestBody.NomName = this.Headerdata[0].NomName;
          requestBody.NomAdhaarno = this.Headerdata[0].NomAdhaarno;     
          requestBody.PensionRelt =this.Headerdata[0].PensionRelt;
          requestBody.IsMinor = this.Headerdata[0].IsMinor;
          requestBody.GurRel  = this.Headerdata[0].GurRel;
          requestBody.GurName = this.Headerdata[0].GurName;
          requestBody.GurAadhar = this.Headerdata[0].GurAadhar; 
          requestBody.GurContact = this.Headerdata[0].GurContact;
          requestBody.REQUESTSTATUS = value;     
          requestBody.COMMENTS ="";       
         
       
          var oModel = this.getView().getModel("LifeModel");
           
            oModel.create("/LifeSet",requestBody, {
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
                    var data = JSON.parse(error.responseText);
                    if(data){
                        var Mssg = data.error.message.value;
                        that.onfunctionerror(Mssg);
                       }
                }.bind(this)

            }); 
        },
        onPressRejectcall:function(rejecttxt){
            var that = this;   
            sap.ui.core.BusyIndicator.show();
            var value ="R";
            var requestBody = {};
            requestBody.RequestId = this.Headerdata[0].RequestId ;
            requestBody.Pernr = this.Headerdata[0].Pernr;
            requestBody.RequestedByPernr  = this.Headerdata[0].RequestedByPernr;
            requestBody.SubDate = this.Headerdata[0].SubDate;
            requestBody.FromDate = this.Headerdata[0].FromDate; 
            requestBody.ToDate = this.Headerdata[0].ToDate;
            requestBody.SubMode = this.Headerdata[0].SubMode;     
            requestBody.ReferenceNo =this.Headerdata[0].ReferenceNo;     
            requestBody.BrCode = this.Headerdata[0].BrCode ;
            requestBody.BrName = this.Headerdata[0].BrName;
            requestBody.OffpfNo  = this.Headerdata[0].OffpfNo;
            requestBody.OffName = this.Headerdata[0].OffName;
            requestBody.OffRemarks = this.Headerdata[0].OffRemarks; 
            requestBody.NomName = this.Headerdata[0].NomName;
            requestBody.NomAdhaarno = this.Headerdata[0].NomAdhaarno;     
            requestBody.PensionRelt =this.Headerdata[0].PensionRelt;
            requestBody.IsMinor = this.Headerdata[0].IsMinor;
            requestBody.GurRel  = this.Headerdata[0].GurRel;
            requestBody.GurName = this.Headerdata[0].GurName;
            requestBody.GurAadhar = this.Headerdata[0].GurAadhar; 
            requestBody.GurContact = this.Headerdata[0].GurContact;
            requestBody.REQUESTSTATUS = value;     
            requestBody.COMMENTS =rejecttxt;         
          var oModel = this.getView().getModel("LifeModel");
          oModel.setUseBatch(false);
          oModel.create("/LifeSet",requestBody, {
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
                  var data = JSON.parse(error.responseText);
                  if(data){
                      var Mssg = data.error.message.value;
                      that.onfunctionerror(Mssg);
                     }  
              }.bind(this)

          }); 
        },
        onfunctionerror:function(mesg){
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
      dateFormat: function (oDate) {
        var formattedDate;
        if ((oDate === "0000-00-00") || (oDate === "    -  -  ") || (oDate === undefined)) {
          formattedDate = "";
        } else {
          var oFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "dd/MM/yyyy"
          });
          formattedDate = oFormat.format(oDate);
        }
        return formattedDate;
      },
     
      onPressReject: function () {
        var self = this;
        var oView = self.getView();
        var oDialog = new sap.m.Dialog({
            title: 'Reject PF',
            type: 'Message',
            content: [
                new sap.m.Label({
                    text: 'Reject PF',
                    labelFor: 'rejectDialogTextarea'
                }),
                new sap.m.TextArea('rejectDialogTextarea', {
                    width: '100%',
                    placeholder: 'Add note',
                    maxLength: 30,
                    showExceededText: true
                })
            ],
            beginButton: new sap.m.Button({
                type: sap.m.ButtonType.Reject,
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
            endButton: new sap.m.Button({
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
    handleLinkPress:function(oEvent){
        var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
        window.open(obj.Uri);
    },
    onNavBack: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View1");
      },    
    });
  });
