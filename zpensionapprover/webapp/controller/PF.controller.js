sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Text",
    "sap/m/TextArea",
    "sap/m/Button",
    "sap/m/library",
    "sap/ui/model/json/JSONModel",
    "sap/ui/comp/valuehelpdialog/ValueHelpDialog",
  ],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, Dialog, Label, Text, TextArea, Button, MobileLibrary, JSONModel, ValueHelpDialog) {
    "use strict";
    var oLoansModel, that, LOPModel, excelContent = [];
    return Controller.extend("zpensionapprover.controller.PF", {
      onInit: function () {
        that = this;
        this.getOwnerComponent().getRouter().getRoute('PF').attachPatternMatched(this._onObjectMatched, this);
        var ReqAttachModel = new sap.ui.model.json.JSONModel();
        ReqAttachModel.setData([]);
        this.getView().setModel(ReqAttachModel, "ReqAttachModel");

        var Appr1AttachModel = new sap.ui.model.json.JSONModel();
        Appr1AttachModel.setData([]);
        this.getView().setModel(Appr1AttachModel, "Appr1AttachModel");

        var Appr2AttachModel = new sap.ui.model.json.JSONModel();
        Appr2AttachModel.setData([]);
        this.getView().setModel(Appr2AttachModel, "Appr2AttachModel");
        var Appr3AttachModel = new sap.ui.model.json.JSONModel();
        Appr3AttachModel.setData([]);
        this.getView().setModel(Appr3AttachModel, "Appr3AttachModel");

      },
      _onObjectMatched: function (oEvent) {
        sap.ui.core.BusyIndicator.show();
        this.getView().byId("approve").setEnabled(true);
        this.getView().byId("reject").setEnabled(true);
        var PfLocalMDL = new sap.ui.model.json.JSONModel();
        PfLocalMDL.setData([]);
        this.getView().setModel(PfLocalMDL, "PfLocalMDL");
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", false);

        var AttachModel = new sap.ui.model.json.JSONModel();
        AttachModel.setData([]);
        this.getView().setModel(AttachModel, "AttachModel");

        this.Headerdata = [];
        this.aDeletedAttach = [];
        var ReqId = oEvent.getParameter('arguments').RequestId;

        var PerId = Number(oEvent.getParameter('arguments').PfNo).toString();
        //var PerId = "10331";
        this.getView().getModel("PFGraModel").read("/HEADERSet(Pernr='" + PerId + "',RequestId='" + ReqId + "')", {
          urlParameters: {
            $expand: "AttachmentSet,Loans_adv_agSet,lwp_suspSet"
          },
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            this.Headerdata.push(oData);
            this.getView().getModel("PfLocalMDL").setData(oData);

            var oLoansModel = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(oLoansModel, "oLoansModel");
            this.getView().byId("idLoansTable").getModel("oLoansModel").setData(oData.Loans_adv_agSet.results);
            var LOPModel = new sap.ui.model.json.JSONModel([]);
            this.getView().setModel(LOPModel, "LOPModel");
            this.getView().getModel("LOPModel").setData(oData.lwp_suspSet.results);
            var array = [],
              array1 = [],
              array2 = [],
              array3 = [],
              array4 = [];
            for (var i in oData.AttachmentSet.results) {
              switch (oData.AttachmentSet.results[i].ApproverLevel) {
                case "R":
                  array.push(oData.AttachmentSet.results[i]);
                  break;
                case "1":
                  array1.push(oData.AttachmentSet.results[i]);
                  break;
                case "2":
                  array2.push(oData.AttachmentSet.results[i]);
                  break;
                case "3":
                  array3.push(oData.AttachmentSet.results[i]);
                  break;
                default:
                  break;
              }
            }
            this.getView().getModel("ReqAttachModel").setData(array);
            this.getView().getModel("Appr1AttachModel").setData(array1);
            this.getView().getModel("Appr2AttachModel").setData(array2);
            this.getView().getModel("Appr3AttachModel").setData(array3);
            switch (oData.CurrentApprovalLevel) {
              case "1":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                break;
              case "2":
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                break;
              case "3":
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                break;
              case "4":
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", true);
                break;
              default:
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
                  // if (oAction === "OK") {
                  //   that.onPressNavbutton();
                  // }
                }
              });

          }.bind(this)

        });

      },
      onAfterRendering: function () {
        this.getView().byId("approve").setVisible(false);
        this.getView().byId("reject").setVisible(false);
        this.getView().byId("idPrevious").setVisible(false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", true);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1editable", false);
        var oLoansModel = new sap.ui.model.json.JSONModel([]);
        this.getView().byId("idLoansTable").setModel(oLoansModel, 'oLoansModel')
        var LOPModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(LOPModel, "LOPModel");
      },
      onTabChange: function (oEvent) {
        var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
        if (oEvent.getSource().getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          if (oEvent.getSource().getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },
      onPressNext: function () {
        var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
        var tab = this.getView().byId("idIconTabBar").getSelectedKey();
        tab = Number(tab) + 1;
        this.getView().byId("idIconTabBar").setSelectedKey(tab.toString());
        if (this.getView().byId("idIconTabBar").getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          if (this.getView().byId("idIconTabBar").getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },
      onPressPrev: function () {
        var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
        var tab = this.getView().byId("idIconTabBar").getSelectedKey();
        tab = Number(tab) - 1;
        this.getView().byId("idIconTabBar").setSelectedKey(tab.toString());
        if (this.getView().byId("idIconTabBar").getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          if (this.getView().byId("idIconTabBar").getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },

      onPressNavbutton: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View1");
      },
      handleLinkPress: function (oEvent) {
        var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
        window.open(obj.Uri);
      },
      dateForSap: function (inDate) {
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
      },
      onUpdatedata: function () {
    var that = this;
    sap.ui.core.BusyIndicator.show();
    this.getView().byId("approve").setEnabled(false);
    this.getView().byId("reject").setEnabled(false);
    // this.getView().byId("idBtnApprove").setEnabled(false);
 
    var SubModel = this.getView().getModel("PfLocalMDL");
    var jModel = new sap.ui.model.json.JSONModel();
    var sData = SubModel.getJSON();
    jModel.setJSON(sData);
 
    jModel.oData.Dos = new Date(jModel.oData.Dos);
    jModel.oData.ClaimDate = new Date(jModel.oData.ClaimDate);
    jModel.oData.Dob = new Date(jModel.oData.Dob);
    jModel.oData.Doj = new Date(jModel.oData.Doj);
    jModel.oData.ApplicantDob = new Date(jModel.oData.ApplicantDob);
    jModel.oData.Deathdate = new Date(jModel.oData.Deathdate);
 
    var aItemData = this.getView().byId("idLoansTable").getModel("oLoansModel").getData();
    jModel.oData.Loans_adv_agSet = aItemData;
    jModel.oData.RequestStatus = this.status;
 
    var jModel1 = new sap.ui.model.json.JSONModel();
    var sData1 = this.getView().getModel("LOPModel").getJSON();
    jModel1.setJSON(sData1);
    jModel.oData.lwp_suspSet = jModel1.oData;
    for (let i = 0; i < jModel.oData.lwp_suspSet.length; i++) {
        jModel.oData.lwp_suspSet[i].Begda = this.dateForSap(jModel.oData.lwp_suspSet[i].Begda);
        jModel.oData.lwp_suspSet[i].Endda = this.dateForSap(jModel.oData.lwp_suspSet[i].Endda);
    }
 
    jModel.oData.ApprovalStatus = this.status;
 
    // Attachments
    // final attachment list - to be pushed with payload
    var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
    var aFinalAttachArray = [];
    if (level != 4) {
        var Model = "Appr" + level + "AttachModel";
        var oModel = that.getView().getModel(Model);
        var oModelData = oModel.getData()|| [];
        
 
        // file names that are actually still shown in the upload control
        var aVisible = null;
        that.getView().findAggregatedObjects(true, function (c) {
            return c.isA("sap.m.UploadCollection") ||c.isA("sap.m.upload.UploadSet");
        }).forEach(function (c) {
          var oInfo=c.getBinding("items");
          var bOurs=(oInfo  && oInfo.model===Model) ||
          c.getItems().some(function(i){return i.getBindingContext(Model);});
          if(bOurs){
            aVisible =(aVisible ||[]).concat(c.getItems().map(function(i){
              return i.getFileName();
            }));
          
            }
        });
        console.log("aVisible:",aVisible,"model data:",oModelData);
 
        for (var k in oModelData) {
            // deleted on screen: do not send it
            var f=oModelData[k];
            var sName=f.Fname||f.Ename||f.FileName;
            var sVal=f.Fdata||f.Edata||f.Value;
            if (aVisible && aVisible.indexOf(sName) === -1) {
                continue;
            }
            var aAttachObj = {
                Pernr: jModel.oData.Pernr,
                ReqId: jModel.oData.RequestId,
                FileName: oModelData[k].Fname,
                Value: oModelData[k].Fdata,
                MimeType: oModelData[k].MimeType,
                ApproverLevel: level
            };
            aFinalAttachArray.push(aAttachObj);
        }
        jModel.oData.AttachmentSet = aFinalAttachArray;
    } else {
        jModel.oData.AttachmentSet = [];
    }
 
   var oPEModel = this.getView().getModel("PFGraModel");
 
    oPEModel.create("/HEADERSet", jModel.oData, {
        success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            // that.getView().byId("approve").setEnabled(true);
            if (this.status === "A") {
                var sMsg = "Request has been Approved";
            } else {
                var sMsg = "Request has been Rejected";
            }
            sap.m.MessageBox.success(sMsg, {
                title: "Information",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function (oAction) {
                    if (oAction === "OK") {
                        that.onPressNavbutton();
                    }
                }
            });
        }.bind(this),
        error: function (error, response) {
            sap.ui.core.BusyIndicator.hide();
            // that.getView().byId("idBtnApprove").setEnabled(true);
            that.getView().byId("approve").setEnabled(true);
            that.getView().byId("reject").setEnabled(true);
            sap.m.MessageToast.show("Error");
            var data = JSON.parse(error.responseText);
            if (data) {
                var Mssg = data.error.message.value;
                that.onfunctionerror(Mssg);
            }
        }.bind(this)
    });
},
      // onUpdatedata: function () {
      //   var that = this;
      //   sap.ui.core.BusyIndicator.show();
      //   this.getView().byId("approve").setEnabled(false);
      //   this.getView().byId("reject").setEnabled(false);
      //   // this.getView().byId("idBtnApprove").setEnabled(false);
      //   var SubModel = this.getView().getModel("PfLocalMDL");
      //   var jModel = new sap.ui.model.json.JSONModel();
      //   var sData = SubModel.getJSON();
      //   jModel.setJSON(sData);
      //   // jModel.oData.Loans_adv_agSet = this.getView().getModel("oLoansModel").getData();
      //   // jModel.oData.lwp_suspSet = this.getView().getModel("LOPModel").getData();
      //   // for (let i = 0; i < jModel.oData.headertolwp.results.length; i++) {
      //   //   jModel.oData.lwp_suspSet[i].Begda = this.dateForSap(jModel.oData.lwp_suspSet[i].Begda);
      //   //   jModel.oData.lwp_suspSet[i].Endda = this.dateForSap(jModel.oData.lwp_suspSet[i].Endda);
      //   // }
      //   jModel.oData.Dos = new Date(jModel.oData.Dos);
      //   jModel.oData.ClaimDate = new Date(jModel.oData.ClaimDate);
      //   jModel.oData.Dob = new Date(jModel.oData.Dob);
      //   jModel.oData.Doj = new Date(jModel.oData.Doj);
      //   jModel.oData.ApplicantDob = new Date(jModel.oData.ApplicantDob);
      //   jModel.oData.Deathdate = new Date(jModel.oData.Deathdate);
      //   var aItemData = this.getView().byId("idLoansTable").getModel("oLoansModel").getData();
      //   jModel.oData.Loans_adv_agSet = aItemData;
      //   jModel.oData.RequestStatus = this.status

      //   var jModel1 = new sap.ui.model.json.JSONModel();
      //   var sData1 = this.getView().getModel("LOPModel").getJSON();
      //   jModel1.setJSON(sData1);
      //   jModel.oData.lwp_suspSet = jModel1.oData;
      //   for (let i = 0; i < jModel.oData.lwp_suspSet.length; i++) {
      //     jModel.oData.lwp_suspSet[i].Begda = this.dateForSap(jModel.oData.lwp_suspSet[i].Begda);
      //     jModel.oData.lwp_suspSet[i].Endda = this.dateForSap(jModel.oData.lwp_suspSet[i].Endda);
      //   }

      //   jModel.oData.ApprovalStatus = this.status;
      //   //Attachments
      //   //final attachment list - to be pushed with payload
      //   // var oModel = this.getView().getModel("AttachmentModel");
      //   var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");  
      //   if (level != 4) {
      //     // var Model = "Appr" + level + "AttachModel";
      //     // var oModel = that.getView().getModel(Model);
      //     // var oModelData = oModel.getData();
      //     // var aFinalAttachArray = [];
      //     // for (var k in oModelData) {
      //     //   var aAttachObj = {
      //     //     Pernr: jModel.oData.Pernr,
      //     //     ReqId: jModel.oData.RequestId,
      //     //     FileName: oModelData[k].Fname,
      //     //     Value: oModelData[k].Fdata,
      //     //     MimeType: oModelData[k].MimeType,
      //     //     ApproverLevel: level
      //     //   };
      //     //   aFinalAttachArray.push(aAttachObj);
      //     // }
      //     var Model = "Appr" + level + "AttachModel";
      //     var oModel = that.getView().getModel(Model);
      //     var oModelData = oModel.getData();
      //     var aFinalAttachArray = [];

      //     for (var k in oModelData) {

      //       var aAttachObj = {
      //         Pernr: jModel.oData.Pernr,
      //         ReqId: jModel.oData.RequestId,
      //         FileName: oModelData[k].Fname,
      //         Value: oModelData[k].Fdata,
      //         MimeType: oModelData[k].MimeType,
      //         ApproverLevel: level
      //       };

      //       aFinalAttachArray.push(aAttachObj);
      //     }

      //     jModel.oData.AttachmentSet = aFinalAttachArray;

      //     jModel.oData.AttachmentSet = aFinalAttachArray;
      //   } else {
      //     jModel.oData.AttachmentSet = [];
      //   }
      //   var oModel = this.getView().getModel("PFGraModel");

      //   oModel.create("/HEADERSet", jModel.oData, {
      //     success: function (oData, response) {
      //       sap.ui.core.BusyIndicator.hide();
      //       // that.getView().byId("approve").setEnabled(true);
      //       if (this.status === "A") {
      //         var sMsg = "Request has been Approved";
      //       } else {
      //         var sMsg = "Request has been Rejected";
      //       }
      //       sap.m.MessageBox.success(
      //         sMsg, {
      //           title: "Information",
      //           actions: [sap.m.MessageBox.Action.OK],
      //           onClose: function (oAction) {
      //             if (oAction === "OK") {
      //               that.onPressNavbutton();
      //             }
      //           }
      //         });
      //     }.bind(this),
      //     error: function (error, response) {
      //       sap.ui.core.BusyIndicator.hide();
      //       // that.getView().byId("idBtnApprove").setEnabled(true);
      //       that.getView().byId("approve").setEnabled(true);
      //       that.getView().byId("reject").setEnabled(true);
      //       sap.m.MessageToast.show("Error");
      //       var data = JSON.parse(error.responseText);
      //       if (data) {
      //         var Mssg = data.error.message.value;
      //         that.onfunctionerror(Mssg);
      //       }
      //     }.bind(this)

      //   });
      // },
      onfunctionerror: function (mesg) {
        sap.m.MessageBox.error(
          mesg, {
            title: "Information",
            actions: [sap.m.MessageBox.Action.OK],
            onClose: function (oAction) {
              if (oAction === "OK") {
                that.onPressNavbutton();
              }
            }
          });
      },

      onChangeFile: function (oEvent) {
        excelContent = [];
        if (
          window.File &&
          window.FileReader &&
          window.FileList &&
          window.Blob
        ) {
          this.handleFileSelect(oEvent);
        } else {}
      },
      // handleFileSelect: function (evt) {
      //   //var ftype1;
      //   var filedata = [];
      //   var j = 0;
      //   var files = evt.getParameters().files;
      //   var oSelf=this;
      //   this.getView().findAggregatedObjects(true,function(c){
      //     return c.isA("sap.m.UploadCollection");
      //   }).forEach(function(c){
      //     if(!c.data("delBound")){
      //       c.data("delBound",true);
      //       c.attachFileDeleted(oSelf.onFileDeleted,oSelf);
      //       console.log("fileDeleted attached to",c.getId());
      //     }
      //   });
      //   for (var i = 0; i < files.length; i++) {
      //     let file = files[i];
      //     let reader = new FileReader();
      //     let Linum = j;
      //     let ftype1;
      //     let fname = file.name;
      //     let ftype = file.type;
      //     if (ftype === "image/jpeg") {
      //       ftype1 = ".JPG";
      //     } else if (
      //       ftype ===
      //       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      //     ) {
      //       ftype1 = ".xlsx";
      //     } else if (ftype === "application/kswps") {
      //       ftype1 = ".PDF";
      //     } else {
      //       ftype1 = ftype;
      //     }
      //     reader.onload = function (readerEvt) {

      //       var binaryString;

      //       if (!readerEvt) {
      //         binaryString = reader.content;
      //       } else {
      //         binaryString = readerEvt.target.result;
      //       }

      //       var base64 = btoa(binaryString);

      //       var xfdata = {
      //         DocumentId: Date.now().toString() + "_" + Linum,
      //         Linum: Linum.toString(),
      //         Fname: fname.toString(),
      //         Ftype: ftype1.toString(),
      //         Fdata: base64,
      //         MimeType: ftype
      //       };

      //       var level = that.getView()
      //         .getModel("PfLocalMDL")
      //         .getProperty("/CurrentApprovalLevel");

      //       var Model = "Appr" + level + "AttachModel";

      //       var oModel = that.getView().getModel(Model);

      //       var aData = oModel.getData() || [];

      //       aData.push(xfdata);

      //       oModel.setData(aData);

      //       oModel.refresh(true);
      //       console.log("after add:",aData.map(function(f){return(f.Fname || "NO NAME")+"|DATA:"+(f.Fdata ? f.Fdata.length:0);}))

      //     };
      //     // reader.onload = function (readerEvt) {
      //     //   var binaryString;
      //     //   if (!readerEvt) {
      //     //     binaryString = reader.content;
      //     //   } else {
      //     //     binaryString = readerEvt.target.result;
      //     //   }
      //     //   var base64 = btoa(binaryString);
      //     //   var xfdata = {
      //     //     Linum: Linum.toString(),
      //     //     Fname: fname.toString(),
      //     //     Ftype: ftype1.toString(),
      //     //     Fdata: base64,
      //     //     MimeType: ftype
      //     //   };
      //     //   filedata.push(xfdata);
      //     //   excelContent.push(filedata);
      //     //   // aUploadedAtttachArray.push(xfdata);
      //     //   var level = that.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
      //     //   var Model = "Appr" + level + "AttachModel";
      //     //   var oModel = that.getView().getModel(Model);
      //     //   var oModelData = oModel.getData();
      //     //   oModelData.push(xfdata);
      //     // };
      //     if (FileReader.prototype.readAsBinaryString === undefined) {
      //       FileReader.prototype.readAsBinaryString = function (fileData) {
      //         var binary = "";
      //         var pt = this;
      //         var reader = new FileReader();
      //         reader.onload = function (readerEvt) {
      //           var bytes = new Uint8Array(reader.result);
      //           var length = bytes.byteLength;
      //           for (var i = 0; i < length; i++) {
      //             binary += String.fromCharCode(bytes[i]);
      //           }
      //           pt.content = binary;
      //           $(pt).trigger("onload");
      //         };
      //         reader.readAsArrayBuffer(fileData);
      //         excelContent.push(filedata);
      //       };
      //     }
      //     reader.readAsBinaryString(file);
      //     j = j + 1;
      //   }
      // },

      // onFileDeleted: function (oEvent) {
      //   this.deleteItemById(oEvent.getParameter("documentId"));
      // },
      handleFileSelect: function (evt) {
    var filedata = [];
    var j = 0;
    var files = evt.getParameters().files;
 
    for (var i = 0; i < files.length; i++) {
        let file = files[i];
        let reader = new FileReader();
        let Linum = j;
        let fname = file.name;
        let ftype = file.type;
        let ftype1;
 
        if (ftype === "image/jpeg") {
            ftype1 = ".JPG";
        } else if (
            ftype ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        ) {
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
                DocumentId: Date.now().toString() + "_" + Linum,
                Linum: Linum.toString(),
                Fname: fname.toString(),
                Ftype: ftype1.toString(),
                Fdata: base64,
                MimeType: ftype
            };
 
            var level = that
                .getView()
                .getModel("PfLocalMDL")
                .getProperty("/CurrentApprovalLevel");
 
            var Model = "Appr" + level + "AttachModel";
            var oModel = that.getView().getModel(Model);
            var aData = oModel.getData() || [];
 
            // remove files the user deleted on screen (control keeps them
            // internally with status "pendingUploadDeleted")
            var aShown = null;
            that.getView().findAggregatedObjects(true, function (c) {
                var o = c.isA && c.isA("sap.m.UploadCollection") && c.getBindingInfo("items");
                return o && o.model === Model;
            }).forEach(function (c) {
                console.log("items status:", c.getItems().map(function (it) {
                    return it.getFileName() + ":" + it._status;
                }));
                aShown = c.getItems().filter(function (it) {
                    return it._status !== "pendingUploadDeleted";
                }).map(function (it) {
                    return it.getFileName();
                });
            });
            if (aShown) {
                aData = aData.filter(function (f) {
                    return aShown.indexOf(f.Fname || f.FileName) !== -1;
                });
            }
 
            aData.push(xfdata);
            oModel.setData(aData);
            oModel.refresh(true);
 
            console.log("after add:", aData.map(function (f) {
                return (f.Fname || f.FileName) + " | data: " + (f.Fdata ? f.Fdata.length : 0);
            }));
        };
 
        if (FileReader.prototype.readAsBinaryString === undefined) {
            FileReader.prototype.readAsBinaryString = function (fileData) {
                var binary = "";
                var pt = this;
                var reader = new FileReader();
                reader.onload = function (readerEvt) {
                    var bytes = new Uint8Array(reader.result);
                    var length = bytes.byteLength;
                    for (var i = 0; i < length; i++) {
                        binary += String.fromCharCode(bytes[i]);
                    }
                    pt.content = binary;
                    $(pt).trigger("onload");
                };
                reader.readAsArrayBuffer(fileData);
                excelContent.push(filedata);
            };
        }
        reader.readAsBinaryString(file);
        j = j + 1;
    }
},
 
// ----------------------------------------------------------------------
// 2) onFileDeleted - replace the active one (line ~636)
// ----------------------------------------------------------------------
onFileDeleted: function (oEvent) {
    console.log("onFileDeleted fired");
    var sDocId = oEvent.getParameter("documentId");
    var oItem = oEvent.getParameter("item");
    var sName = oItem && oItem.getFileName();
    var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
    var oModel = this.getView().getModel("Appr" + level + "AttachModel");
 
    var aData = (oModel.getData() || []).filter(function (f) {
        return sDocId ? f.DocumentId !== sDocId : (f.Fname || f.FileName) !== sName;
    });
 
    oModel.setData(aData);
    oModel.refresh(true);
},
      // onFileDeleted: function (oEvent) {
      //   debugger;

      //   var oItem = oEvent.getParameter("item");

      //   if (!oItem) {
      //     return;
      //   }

      //   var oContext = oItem.getBindingContext();

      //   if (!oContext) {
      //     return;
      //   }

      //   var sModelName = oContext.getModel().getName();

      //   var oModel = this.getView().getModel(sModelName);

      //   var aData = oModel.getData() || [];

      //   var iIndex = parseInt(
      //     oContext.getPath().replace("/", ""),
      //     10
      //   );

      //   if (iIndex > -1) {
      //     aData.splice(iIndex, 1);
      //     oModel.setData(aData);
      //     oModel.refresh(true);
      //   }
      // },


      onStartUpload: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        var cFiles = oUploadCollection.getItems().length;
        var uploadInfo = cFiles + " file(s)";
        if (cFiles > 0) {
          oUploadCollection.upload();
        }
      },

      onBeforeUploadStarts: function (oEvent) {
        var oSlug = new UploadCollectionParameter({
          name: "slug",
          value: oEvent.getParameter("fileName")
        });
        oEvent.getParameters().addHeaderParameter(oSlug);
      },

      onUploadComplete: function (oEvent) {
        var FileName = oEvent.getParameter("files")[0].fileName;
        var oUploadCollection = this.getView().byId("UploadCollection");
        for (var i = 0; i < oUploadCollection.getItems().length; i++) {
          if (oUploadCollection.getItems()[i].getFileName() === sUploadedFileName) {
            oUploadCollection.removeItem(oUploadCollection.getItems()[i]);
            break;
          }
        }
      },

      onSelectChange: function (oEvent) {
        var oUploadCollection = this.getView().byId("UploadCollection");
        oUploadCollection.setShowSeparators(oEvent.getParameters().selectedItem.getProperty("key"));
      },
      onPressApprove: function () {
        var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
        // if (level == "1" ||
        //     level == "2") {
        var id = "idCheck" + level;
        if (!this.getView().byId(id).getSelected()) {
          this.getView().byId(id).setValueState("Error");
          var sMsg = "Please check the declaration checkbox to approve the request";
          sap.m.MessageBox.error(sMsg);
        } else {
          if (this.validateLoans() && this.validateLOP()) {
            this.status = "A";
            this.onUpdatedata();
          }
        }
        // } else {
        //     this.status = "A";
        //     this.onUpdatedata();
        // }
      },
      onChangeComments: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },

      onChangeBox: function (oEvent) {
        if (oEvent.getSource().getSelected()) {
          oEvent.getSource().setValueState("None");
        }
      },

      onPressReject: function () {
        var level = this.getView().getModel("PfLocalMDL").getProperty("/CurrentApprovalLevel");
        var id = "idApr" + level + "Comments";
        if (!this.getView().byId(id).getValue()) {
          this.getView().byId(id).setValueState("Error");
          var sMsg = "Please enter the comments to reject the request";
          sap.m.MessageBox.error(sMsg);
        } else {
          this.status = "R";
          this.onUpdatedata();
        }
      },
      //Add button - Loans/Advance Table
      _onAddTabRow: function (oEvt) {
        var aData = this._EmptyModel(),
          arrFiltered = [],
          arrData = this.getView().byId("idLoansTable").getModel('oLoansModel').getData(),
          oItemsModel = new JSONModel(),
          sMessage;

        arrFiltered = arrData.filter(function (val, indx, ares) {
          return val.Account == '';
        })

        if (arrFiltered.length) {
          sMessage = "Please enter the Empty Row to add new Row!";
          MessageBox.warning(sMessage);
        } else {
          arrData.push(aData[0]);
        }

        oItemsModel.setData(arrData);
        this.getView().byId("idLoansTable").setModel(oItemsModel, 'oLoansModel');

      },
      //Loans/Advances item
      _EmptyModel: function (oEvt) {
        return [{
          "LoansAdvAg": '',
          "Comments": '',
          "Branch": '',
          "PresentBal": '',
          "Account": ''
        }]
      },

      //initial loading of line items
      _onInitAppData: function (oEvt) {
        var aTabData = this._EmptyModel(),
          oLoansModel = new JSONModel();

        oLoansModel.setData(aTabData);

        this.getView().byId("idLoansTable").setModel(oLoansModel, 'oLoansModel');
      },

      //Delete button - Loans/Advance table
      _onDeleteTabrow: function (oEvt) {
        var arrData = [],
          arrSelectedPaths = [],
          oModel = new JSONModel(),
          index, indx, arrDeleteRecs = [],
          arrFilteredData = [];

        //calculate index of deleted row
        arrSelectedPaths = this.getView().byId("idLoansTable").getSelectedContextPaths();
        arrData = this.getView().byId("idLoansTable").getModel('oLoansModel').getData();

        //removing the row
        for (index = 0; index < arrSelectedPaths.length; index++) {
          arrFilteredData = arrData.filter(function (val, ind, res) {
            return ind == parseInt(arrSelectedPaths[index].slice(1));
          });
          arrDeleteRecs.push(arrFilteredData[0]);
        }
        for (indx = 0; indx < arrDeleteRecs.length; indx++) {
          arrData = arrData.filter(function (val, ind, res) {
            return val.Account !== arrDeleteRecs[indx].Account;
          });
        }
        oModel.setData(arrData);
        this.getView().byId("idLoansTable").setModel(oModel, 'oLoansModel');
      },

      //Change Loan Type
      onActionType: function (oEvt) {
        var sLoanType = oEvt.getParameters().newValue,
          Path = oEvt.getSource().getBindingContext("oLoansModel").getPath(),
          spath = Path.split("/")[1];
        if (sLoanType) {
          oEvt.getSource().setValueState();
        }

        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Comments", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Branch", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/PresentBal", '');
        this.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Account", '');

        if (sLoanType == "OTHERS IF ANY") {
          this.getView().byId("Desc").setVisible(true); //showing comments column in case of Other's selection
          this.getView().byId("idLoansTable").getItems()[Number(spath)].getCells()[1].setEditable(true); //enable comment's field
        }

      },

      //Branch F4 Help
      handleBranchSet: function (oEvent) {
        var Path = oEvent.getSource().getBindingContext("oLoansModel").getPath();
        this.theTokenInput = this.getView().byId(oEvent.getParameter("id"));
        this.aKeys = ["Zbbranch"];
        this.aDescr = ["ZbranchText"];
        var oValueHelpDialog = new ValueHelpDialog({
          basicSearchText: "",
          title: "Select branch",
          supportMultiselect: false,
          supportRanges: false,
          supportRangesOnly: false,
          key: this.aKeys[0],
          descriptionKey: this.aDescr[0],
          stretch: sap.ui.Device.system.phone,
          ok: function (oControlEvent) {
            that.theTokenInput.setValue(oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));
            that.getView().byId("idLoansTable").getModel("oLoansModel").setProperty(Path + "/Branch", oControlEvent.getParameters("tokens").tokens[0].getProperty("key"));

            oValueHelpDialog.close();
          },
          cancel: function (oControlEvent) {
            oValueHelpDialog.close();
          },

          afterClose: function () {
            oValueHelpDialog.destroy();
          }
        });
        var oColModel = new sap.ui.model.json.JSONModel();
        oColModel.setData({
          cols: [{
            label: "Branch Type",
            template: "Zbbranch"
          }, {
            label: "Branch Name",
            template: "ZbranchText"
          }]
        });
        oValueHelpDialog.getTable().setModel(oColModel, "columns");
        // oValueHelpDialog.getTable().setModel(this.getModel());
        oValueHelpDialog.getTable().setModel(this.getOwnerComponent().getModel());
        if (oValueHelpDialog.getTable().bindRows) {
          oValueHelpDialog.getTable().bindRows("/ZhrSrchBranchSet", null, null);
        }
        var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
          advancedMode: true,
          filterBarExpanded: false,
          showGoOnFB: false,
          searchEnabled: true,
          showFilterConfiguration: false,
          useToolbar: true
        });
        if (oFilterBar.setBasicSearch) {
          oFilterBar.setBasicSearch(new sap.m.SearchField({
            showSearchButton: true,
            placeholder: "Enter Branch",
            liveChange: function (event) {
              var sValue = event.getParameters().newValue;
              if (isNaN(sValue)) {
                var oFilter1 = new sap.ui.model.Filter("ZbranchText", "Contains", (event.getSource().getValue().toUpperCase()));
              } else {
                var oFilter1 = new sap.ui.model.Filter("Zbbranch", "Contains", (event.getSource().getValue()));
              }
              var bindingInfo = oValueHelpDialog.getTable().getBinding("rows");
              var oFilterArray = new Filter([oFilter1], false);
              bindingInfo.filter([oFilterArray]);
            }
          }));
        }
        oValueHelpDialog.setFilterBar(oFilterBar);
        oValueHelpDialog.open();
        oValueHelpDialog.update();
      },
      onAddLOPItem: function (oEvent) {
        var Model = this.getView().getModel("LOPModel").getData();
        if (Model === undefined) {
          this.getView().getModel("LOPModel").setData([]);
        }
        Model.push({
          Type: "",
          Begda: null,
          Endda: null,
          NoDays: ""
        });
        this.getView().getModel("LOPModel").setData(Model);
        if (Model.length === 15) {
          this.getView().byId("idLOPAdd").setEnabled(false);
        }
      },

      onDeleteLOPItem: function (oEvent) {
        var selectedItem = this.getView()
          .byId("idLOPTable")
          .getSelectedItem()
          .getBindingContext("LOPModel")
          .getPath()
          .split("/")[1];
        var oModel = this.getView().getModel("LOPModel");

        var oData = oModel.getData();
        oData.splice(selectedItem, 1);
        for (var i = 0; i < oData.length; i++) {
          oData[i].SrNo = i + 1;
        }
        this.getView().getModel("LOPModel").setData(oData);
        this.getView().byId("idLOPTable").getSelectedItem().setSelected(false);
      },


      onChangedate: function (oEvent) {
        var startDate = oEvent.getSource().getBindingContext("LOPModel").getObject().Begda;
        var endDate = oEvent.getSource().getBindingContext("LOPModel").getObject().Endda;
        if ((endDate) && (startDate)) {
          if (endDate < startDate) {
            sap.m.MessageBox.show("End date should be greater than Start date");
            oEvent.getSource().setValueState("Error");
          } else {
            oEvent.getSource().setValueState("None");

            var date1 = new Date(startDate);
            var date2 = new Date(endDate);
            var oneDay = 1000 * 60 * 60 * 24;
            var diffInTime = date2.getTime() - date1.getTime();
            var diffInDays = Math.round(diffInTime / oneDay);
            if (isNaN(diffInDays) === true) {
              var noofdays = 0;
            } else {
              var noofdays = diffInDays + 1;
            }
            this.path = oEvent.getSource().getBindingContext("LOPModel").getPath();
            if (diffInDays.toString().includes("-") === true) {
              this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", noofdays.toString());
            } else {
              this.getView().getModel("LOPModel").setProperty(this.path + "/NoDays", noofdays.toString());
            }
          }
        }
      },
      onLoanBalanceChange: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (isNaN(value)) {
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
          var sMessage = "Enter a numeric Value";
          sap.m.MessageBox.error(
            sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          oEvent.getSource().setValue(" ");
          oEvent.getSource().setValueState("Error");
        } else {
          oEvent.getSource().setValueState("None");
        }
        oEvent.getSource().setValue(parseFloat(value).toFixed(2).toString());
      },

      validateLoans: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        // var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var items = this.getView().byId("idLoansTable").getItems();
        var flag = false;
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("oLoansModel").getObject();
            [obj.LoansAdvAg, obj.Branch, obj.PresentBal, obj.Account].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.LoansAdvAg:
                    items[i].getCells()[0].setValueState("Error")
                    var sMessage = "Please Select the type of Loan/Advance"
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    // break;
                    flag = true;
                    return false;
                  case obj.Branch:
                    items[i].getCells()[1].setValueState("Error")
                    var sMessage = "Please Select the Branch";
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    flag = true;
                    return false;

                  case obj.PresentBal:
                    items[i].getCells()[2].setValueState("Error")
                    var sMessage = "Please Enter the Present balance amount";
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    flag = true;
                    return false;
                  case obj.Account:
                    items[i].getCells()[3].setValueState("Error")
                    var sMessage = "Please Enter the Account No.";
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    flag = true;
                    return false;
                }
              } else {
                return true;
              }
            });
            if (!flag) {
              return true;
            }

          }
        } else {
          return true;
        }
      },
      validateLOP: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        // var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var flag = false;
        var items = this.getView().byId("idLOPTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("LOPModel").getObject();
            [obj.Type, obj.Begda, obj.Endda].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.Type:
                    items[i].getCells()[0].setValueState("Error")
                    var sMessage = "Please Select the type(LWP/Suspension)"
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    // break;
                    flag = true;
                    return false;
                  case obj.Begda:
                    items[i].getCells()[1].setValueState("Error");
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    flag = true;
                    return false;
                  case obj.Endda:
                    items[i].getCells()[2].setValueState("Error");
                    var sMessage = "Please Enter the End date";
                    sap.m.MessageBox.error(
                      sMessage, {
                        styleClass: bCompact ? "sapUiSizeCompact" : ""
                      });
                    flag = true;
                    return false;
                }
              } else {
                return true;
              }
            });
            if (!flag) {
              if (obj.Begda > obj.Endda) {
                // items[i].getCells()[1].setValueState("Error");
                // items[i].getCells()[2].setValueState("Error");
                var sMessage = "Start date can't be greater than the end date";
                sap.m.MessageBox.error(
                  sMessage, {
                    styleClass: bCompact ? "sapUiSizeCompact" : ""
                  });
                flag = true;
                return false;
              } else {
                return true;
              }
            }
          }
        } else {
          return true;
        }
      }
    });
  });