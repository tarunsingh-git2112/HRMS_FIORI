sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/Dialog",
  "sap/m/Label",
  "sap/m/Text",
  "sap/m/TextArea",
  "sap/m/Button",
  "sap/m/library",
  "zpensionapprover/model/formatter",
],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, Dialog, Label, Text, TextArea, Button, MobileLibrary, formatter) {
    "use strict";
    var PfNo, sOthersPerrn, lvflag, that, excelContent = [], ReqId, Pernr, PerId;
    return Controller.extend("zpensionapprover.controller.FamilyPension", {
      formatter: formatter,
      onInit: function () {
        that = this;
        this.getOwnerComponent().getRouter().getRoute('FamilyPension').attachPatternMatched(this._onObjectMatched, this);
        this.oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();

        var ReqAttachModel = new sap.ui.model.json.JSONModel();
        ReqAttachModel.setData([]);
        this.getView().setModel(ReqAttachModel, "ReqAttachModel");

        var Appr1AttachModel = new sap.ui.model.json.JSONModel();
        Appr1AttachModel.setData([]);
        this.getView().setModel(Appr1AttachModel, "Appr1AttachModel");

        var Appr2AttachModel = new sap.ui.model.json.JSONModel();
        Appr2AttachModel.setData([]);
        this.getView().setModel(Appr2AttachModel, "Appr2AttachModel");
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

      onAfterRendering: function () {
        ["idenhancedstartdate", "idenhancedenddate", "idNPdate"].forEach(function (item, index) {
          that.getView().byId(item).attachBrowserEvent("keydown", function (e) {
            if (e.keyCode !== 13) {
              e.preventDefault();
            }
          });
        });
        this.getView().byId("approve").setVisible(false);
        this.getView().byId("reject").setVisible(false);
        this.getView().byId("idPrevious").setVisible(false);
        this.getView().byId("idBtnPreview").setVisible(false);
        this.getView().byId("idBtnSave").setVisible(false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
      },

      onTabChange: function (oEvent) {
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        var CurrentApprovalLevel = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (oEvent.getSource().getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
          if (CurrentApprovalLevel == '2' || CurrentApprovalLevel == '3' || CurrentApprovalLevel == '4') {
            this.getView().byId("idBtnPreview").setVisible(true);
            this.getView().byId("idBtnSave").setVisible(true);
          }
          else {
            this.getView().byId("idBtnPreview").setVisible(false);
            this.getView().byId("idBtnSave").setVisible(false);
          }
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          this.getView().byId("idBtnPreview").setVisible(false);
          this.getView().byId("idBtnSave").setVisible(false);
          if (oEvent.getSource().getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },

      onPressNext: function () {
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        var tab = this.getView().byId("idIconTabBar").getSelectedKey();
        tab = Number(tab) + 1;
        this.getView().byId("idIconTabBar").setSelectedKey(tab.toString());
        if (this.getView().byId("idIconTabBar").getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
          if (level == '2' || level == '3' || level == '4') {
            this.getView().byId("idBtnPreview").setVisible(true);
            this.getView().byId("idBtnSave").setVisible(true);
          }
          else {
            this.getView().byId("idBtnPreview").setVisible(false);
            this.getView().byId("idBtnSave").setVisible(false);
          }
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          this.getView().byId("idBtnSave").setVisible(false);
          this.getView().byId("idBtnPreview").setVisible(false);
          if (this.getView().byId("idIconTabBar").getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },
      onPressPrev: function () {
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        var tab = this.getView().byId("idIconTabBar").getSelectedKey();
        tab = Number(tab) - 1;
        this.getView().byId("idIconTabBar").setSelectedKey(tab.toString());
        if (this.getView().byId("idIconTabBar").getSelectedKey() == level) {
          this.getView().byId("approve").setVisible(true);
          this.getView().byId("reject").setVisible(true);
          this.getView().byId("idPrevious").setVisible(true);
          this.getView().byId("idNext").setVisible(false);
          if (level == '2' || level == '3' || level == '4') {
            this.getView().byId("idBtnPreview").setVisible(true);
            this.getView().byId("idBtnSave").setVisible(true);
          }
          else {
            this.getView().byId("idBtnPreview").setVisible(false);
            this.getView().byId("idBtnSave").setVisible(false);
          }
        } else {
          this.getView().byId("approve").setVisible(false);
          this.getView().byId("reject").setVisible(false);
          this.getView().byId("idBtnSave").setVisible(false);
          this.getView().byId("idBtnPreview").setVisible(false);
          this.getView().byId("idNext").setVisible(true);
          if (this.getView().byId("idIconTabBar").getSelectedKey() == "0") {
            this.getView().byId("idPrevious").setVisible(false);
          } else {
            this.getView().byId("idPrevious").setVisible(true);
          }
        }
      },
      _onObjectMatched: function (oEvent) {
        var that = this;
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", true);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);

        ReqId = oEvent.getParameter('arguments').RequestId;
        Pernr = Number(oEvent.getParameter('arguments').PfNo).toString();
        sap.ui.core.BusyIndicator.show();
        this.fnGetCall(ReqId, Pernr);
      },
      fnGetCall: function (ReqId, Pernr) {
        this.getView().getModel("FPoData").read("/PensionSet(RequestId='" + ReqId + "',Pernr='" + Pernr + "')", {
          urlParameters: {
            "$expand": "PensionAttachment"
          },
          success: function (oData, response) {
            var FPLocalMDL = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(FPLocalMDL, "FPLocalMDL");
            this.getView().byId("idDeathDate").setDateValue(oData.PensionerDateOfDeath);
            this.getView().byId("idRetirementDate").setDateValue(oData.RetirementDate);
            this.getView().byId("idAppDob").setDateValue(oData.ApplicantDateOfBirth);
            PerId = oData.Pernr;
            lvflag = oData.lv_flag;
            if (lvflag == true) {
              var EnhancedPenEnd = oData.EnhancedPensionDate;
              this.getView().getModel("FPLocalMDL").setProperty("/EnhancedPensionEndda", EnhancedPenEnd);
            }

            if (oData.CurrentApprovalLevel == "2") {
              // this.getView().getModel("FPLocalMDL").setProperty("/LastBasicPension", oData.Pay50Per);
              this.getView().getModel("FPLocalMDL").setProperty("/NormalPensionPercentage", 100);
              this.getView().getModel("FPLocalMDL").setProperty("/EnhancedPensionPercentage", 100);
            }
            var array = [], array1 = [], array2 = [], array3 = [], array4 = [];
            for (var i in oData.PensionAttachment.results) {
              switch (oData.PensionAttachment.results[i].ApproverLevel) {
                case "0":
                  array.push(oData.PensionAttachment.results[i]);
                  break;
                case "1":
                  array1.push(oData.PensionAttachment.results[i]);
                  break;
                case "2":
                  array2.push(oData.PensionAttachment.results[i]);
                  break;
                case "3":
                  array3.push(oData.PensionAttachment.results[i]);
                  break;
                case "4":
                  array4.push(oData.PensionAttachment.results[i]);
                  break;
                default:
                  break;
              }
            }
            this.getView().getModel("ReqAttachModel").setData(array);
            this.getView().getModel("Appr1AttachModel").setData(array1);
            this.getView().getModel("Appr2AttachModel").setData(array2);
            switch (oData.CurrentApprovalLevel) {
              case "1":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                break;
              case "2":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", true);
                break;
              case "3":
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                break;
              default:
            }
            sap.ui.core.BusyIndicator.hide();
          }.bind(this),
          error: function (error, response) {
            sap.ui.core.BusyIndicator.hide();
          }
        });

      },
      validateData: function () {
        if (this.getView().byId("idpayrate").getValue() == null ||
          this.getView().byId("idpayrate").getValue() == "0.00") {
          this.getView().byId("idpayrate").setValueState("Error");
          var sMessage = "Please Enter the Applicable percentage of pay rate";
          var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
          sap.m.MessageBox.error(
            sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : ""
          });
          return false;
        } else {
          this.getView().byId("idpayrate").setValueState("None");
          return true;
        }
      },
      refresh: function (oEvent) {
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
      },

      onChangeBox: function (oEvent) {
        if (oEvent.getSource().getSelected()) {
          oEvent.getSource().setValueState("None");
        }
      },

      onchangeamount: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (value) {
          if (isNaN(value)) {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("validNumberError");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          } else {
            oEvent.getSource().setValue(parseFloat(value).toFixed(2));
            var amount = parseFloat(this.getView().byId("idbasic").getValue()) + parseFloat(this.getView().byId("idFPP").getValue()) + parseFloat(this.getView().byId("idPQP").getValue()) + parseFloat(this.getView().byId("idall").getValue()) + parseFloat(this.getView().byId("idother").getValue());
            amount = parseFloat(amount).toFixed(2);
            this.getView().byId("idtotal").setValue(parseFloat(amount).toFixed(2));
            this.getView().byId("idtotalpension").setValue(parseFloat(amount).toFixed(2));
            oEvent.getSource().setValueState("None");
            var pay2 = (0.5 * amount);
            var pay = Math.round((0.5 * amount));
            // pay2 = parseFloat(pay2).toFixed(2);
            this.getView().byId("idhalfpay").setValue(parseFloat(pay).toFixed(2));
            this.getView().byId("idmaxpen").setValue(parseFloat(pay2).toFixed(2));
            var paypercentage1 = Math.round(((parseFloat(this.getView().byId("idpayrate").getValue()).toFixed(2)) * (parseFloat(this.getView().byId("idtotal").getValue()).toFixed(2)) / 100));
            this.getView().byId("idapppay").setValue(parseFloat(paypercentage1).toFixed(2));
          }
        var min1 = parseFloat(this.getView().byId("idbasicpension").getValue()).toFixed(2);
        var min2 = parseFloat(this.getView().byId("idapppay").getValue()).toFixed(2);
      
        var MinAd = Math.min(min1, min2);
        this.getView().byId("idminpen").setValue(parseFloat(MinAd).toFixed(2));
        
        }
      },
      onChangePensionDate: function (oEvent) {
        var date3 = oEvent.getSource().getDateValue();
        var yesterday = new Date(date3.getTime() - 864e5)
        this.getView().byId("idenhancedenddate").setDateValue(yesterday);
        this.getView().byId("idenhancedenddate").setDateValue(yesterday);
        this.getView().byId("idAenhancedenddate").setDateValue(yesterday);
      },
      onchangepayrate: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (value) {
          if (isNaN(value)) {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("validNumberError");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          } else {
            oEvent.getSource().setValueState("None");
          }
        }
      },

      onChangeBasicPension: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (value) {
          if (isNaN(value)) {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("validNumberError");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          } else {
            oEvent.getSource().setValueState("None");
            oEvent.getSource().setValue(parseFloat(value).toFixed(2));
            var value2 = this.getView().byId("idnormalpentwice").getValue();
            // var value3 = Math.min(value1, value2);
            var value3 = Math.min(value, value2);
            // this.getView().byId("idenhancedpen").setValue(value3);
            this.getView().byId("idenhancedpen").setValue(parseFloat(value3).toFixed(2));
            this.getView().byId("idenhnet").setValue(parseFloat(value3).toFixed(2));
            var value1 = this.getView().byId("idhalfpay").getValue();
            var value4 = Math.max(value, value1);
            this.getView().byId("idmaxpen").setValue(parseFloat(value4).toFixed(2));
            var last = this.getView().byId("idbasicpension").getValue();
            var Applicable = this.getView().byId("idapppay").getValue();
            var Normal = Math.min(last, Applicable);
            this.getView().byId("idnormalpen").setValue(parseFloat(Normal).toFixed(2));
            this.getView().byId("idnormalpenpay").setValue(parseFloat(Normal).toFixed(2));
            var min1 = parseFloat(this.getView().byId("idbasicpension").getValue()).toFixed(2);
            var min2 = parseFloat(this.getView().byId("idapppay").getValue()).toFixed(2);
            var MinAd = Math.min(min1, min2);
            this.getView().byId("idminpen").setValue(parseFloat(MinAd).toFixed(2));
          }
        }
      },

      onchangemax: function (oEvent) {
        var value = oEvent.getSource().getValue();
        if (value) {
          if (isNaN(value)) {
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact").length;
            oEvent.getSource().setValueState("Error");
            var sMessage = this.oResourceBundle.getText("validNumberError");
            sap.m.MessageBox.error(
              sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : ""
            });
          } else {
            oEvent.getSource().setValueState("None");
          }
        }
        var paypercentage = ((parseFloat(this.getView().byId("idpayrate").getValue()).toFixed(2)) * (parseFloat(this.getView().byId("idtotal").getValue()).toFixed(2)) / 100);
        var paypercentage1 = Math.round(((parseFloat(this.getView().byId("idpayrate").getValue()).toFixed(2)) * (parseFloat(this.getView().byId("idtotal").getValue()).toFixed(2)) / 100));
        this.getView().byId("idapppay").setValue(parseFloat(paypercentage1).toFixed(2));
        // var max1 = parseFloat(this.getView().byId("idapppay").getValue()).toFixed(2);
        // var max2 = parseFloat(this.getView().byId("idminpen").getValue()).toFixed(2);
        // if (max1 && max2) {
        //   var NormalPension = Math.max(max1, max2);
        //   this.getView().byId("idnormalpen").setValue(parseFloat(NormalPension).toFixed(2));
        //   var paypercentage2 = Math.ceil((parseFloat(this.getView().byId("idnormalpenpayper").getValue()).toFixed(2)) * (parseFloat(this.getView().byId("idnormalpen").getValue()).toFixed(2)) / 100);
        //   this.getView().byId("idnormalpenpay").setValue(parseFloat(paypercentage2).toFixed(2));
        // }
        var last = this.getView().byId("idbasicpension").getValue();
        var Applicable = this.getView().byId("idapppay").getValue();
        var NormalPension = Math.min(last, Applicable);
        this.getView().byId("idnormalpen").setValue(parseFloat(NormalPension).toFixed(2));
        this.getView().byId("idnormalpenpay").setValue(parseFloat(NormalPension).toFixed(2));
        if (last && Applicable) {
          var NormalPension = Math.min(last, Applicable);
          this.getView().byId("idnormalpen").setValue(parseFloat(NormalPension).toFixed(2));
          var paypercentage2 = Math.ceil((parseFloat(this.getView().byId("idnormalpenpayper").getValue()).toFixed(2)) * (parseFloat(this.getView().byId("idnormalpen").getValue()).toFixed(2)) / 100);
          this.getView().byId("idnormalpenpay").setValue(parseFloat(paypercentage2).toFixed(2));
        }

        var max3 = (2 * (parseFloat(this.getView().byId("idnormalpen").getValue()).toFixed(2)));
        this.getView().byId("idnormalpentwice").setValue(parseFloat(max3).toFixed(2));
        var min1 = parseFloat(this.getView().byId("idbasicpension").getValue()).toFixed(2);
        var min2 = parseFloat(this.getView().byId("idnormalpentwice").getValue()).toFixed(2);
        if (min1 && min2) {
          var EnhancedPension = Math.min(min1, min2);
          this.getView().byId("idenhancedpen").setValue(parseFloat(EnhancedPension).toFixed(2));
          var paypercentage3 = Math.ceil(parseFloat(this.getView().byId("idenhpenper").getValue() * EnhancedPension / 100).toFixed(2));
          this.getView().byId("idenhnet").setValue(parseFloat(paypercentage3).toFixed(2));
        }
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
        } else {
        }
      },

      handleFileSelect: function (evt) {
        var ftype1;
        var filedata = [];
        var j = 0;
        var files = evt.getParameters().files;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          var reader = new FileReader();
          var Linum = j;
          var fname = file.name;
          var ftype = file.type;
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
              Linum: Linum.toString(),
              Fname: fname.toString(),
              Ftype: ftype1.toString(),
              Fdata: base64,
              MimeType: ftype
            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var level = that.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
            var Model = "Appr" + level + "AttachModel";
            var oModel = that.getView().getModel(Model);
            var oModelData = oModel.getData();
            oModelData.push(xfdata);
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

     
      onFileDeleted: function (oEvent) {  
        console.log(oEvent.getParameters());
        this.deleteItemById(oEvent.getParameter("documentId"));
      },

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

      //Change (30.07.2024)
      onPressSave: function () {
        // var value = "S";
        this.status = "S";
        this.updateRequest();
      },

      onPressPreview: function () {
        var opdfViewer = new sap.m.PDFViewer();
        var sServiceURL = this.getView().getModel("FPoData").sServiceUrl;
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        var sSource = sServiceURL + "/AttachmentSet(Pernr='" + PerId + "',RequestId='" + ReqId + "',FileName='SanctionLetterPreview',ApproverLevel='" + level + "')/$value";
        opdfViewer.setSource(sSource);
        opdfViewer.setShowDownloadButton(false);
        opdfViewer.setTitle("Sanction Letter");
        opdfViewer.open();
      },

      onPressApprove: function () {
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (level == "1") {
          var id = "idCheck" + level;
          if (!this.getView().byId(id).getSelected()) {
            this.getView().byId(id).setValueState("Error");
            var sMsg = "Please check the declaration checkbox to approve the request";
            sap.m.MessageBox.error(sMsg);
          } else {
            this.status = "A";
            this.updateRequest();
          }
        } else {
          if (level == "2") {
            if (this.validateData()) {
              this.status = "A";
              this.updateRequest();
            }
          } else {
            this.status = "A";
            this.updateRequest();
          }
        }
      },

      onChangeComments: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },
      onChangeEnhancedPer: function () {
        var paypercentage3 = Math.ceil(parseFloat(this.getView().byId("idenhpenper").getValue() * this.getView().byId("idenhancedpen").getValue() / 100).toFixed(2));
        this.getView().byId("idenhnet").setValue(parseFloat(paypercentage3).toFixed(2));
      },

      onPressReject: function () {
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        var id = "idApr" + level + "Comments";
        if (!this.getView().byId(id).getValue()) {
          this.getView().byId(id).setValueState("Error");
          var sMsg = "Please enter the comments to reject the request";
          sap.m.MessageBox.error(sMsg);
        } else {
          this.status = "R";
          this.updateRequest();
        }
      },

      updateRequest: function () {
        sap.ui.core.BusyIndicator.show();
        var SubModel = this.getView().getModel("FPLocalMDL");
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);
        jModel.oData.RequestStatus = this.status;
        jModel.oData.RetirementDate = new Date(jModel.oData.RetirementDate);
        // this.getView().byId("idRetirementDate").getDateValue();
        jModel.oData.ProcessedDate = new Date(jModel.oData.ProcessedDate);
        // jModel.oData.Approver1Date = new Date(jModel.oData.Approver1Date);
        jModel.oData.Approver1Date = new Date();
        // jModel.oData.Dod7years = new Date(jModel.oData.Dod7years);
        // jModel.oData.Attaining65YrsDate = new Date(jModel.oData.Attaining65YrsDate);
        jModel.oData.ApplicantDateOfBirth = new Date(jModel.oData.ApplicantDateOfBirth);
        // this.getView().byId("idAppDob").getDateValue();
        jModel.oData.PensionerDateOfDeath = new Date(jModel.oData.PensionerDateOfDeath);
        // jModel.oData.EnhancedPensionDate = new Date(jModel.oData.EnhancedPensionDate);
        if (jModel.oData.CurrentApprovalLevel == "1") {
          jModel.oData.Dod7years = jModel.oData.Dod7years;
          jModel.oData.Attaining65YrsDate = jModel.oData.Attaining65YrsDate;
          // jModel.oData.NormalPensionBegda = jModel.oData.NormalPensionBegda;
          jModel.oData.NormalPensionBegda = new Date(jModel.oData.NormalPensionBegda);
          jModel.oData.EnhancedPensionDate = new Date(jModel.oData.EnhancedPensionDate);
          jModel.oData.EnhancedPensionBegda = jModel.oData.EnhancedPensionBegda;
          jModel.oData.EnhancedPensionEndda = jModel.oData.EnhancedPensionEndda;
        }
        if (jModel.oData.CurrentApprovalLevel == "2") {
          jModel.oData.Dod7years = new Date(jModel.oData.Dod7years);
          jModel.oData.Attaining65YrsDate = new Date(jModel.oData.Attaining65YrsDate);
          jModel.oData.EnhancedPensionDate = new Date(jModel.oData.EnhancedPensionDate);
          jModel.oData.NormalPensionBegda = new Date(jModel.oData.NormalPensionBegda);
          if (this.getView().byId("idenhancedstartdate").getDateValue() == null && this.getView().byId("idenhancedenddate").getDateValue() == null) {
            jModel.oData.EnhancedPensionEndda = null;
            jModel.oData.EnhancedPensionBegda = null;
          }
          else {
            jModel.oData.EnhancedPensionBegda = this.dateForSap(this.getView().byId("idenhancedstartdate").getDateValue());
            jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idenhancedenddate").getDateValue());
            // jModel.oData.EnhancedPensionEndda = null;
          }
          // jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idenhancedenddate").getDateValue());
          // jModel.oData.NormalPensionBegda = this.dateForSap(this.getView().byId("idNPdate").getDateValue());

        } else if (jModel.oData.CurrentApprovalLevel == "3") {
          jModel.oData.Dod7years = new Date(jModel.oData.Dod7years);
          jModel.oData.Attaining65YrsDate = new Date(jModel.oData.Attaining65YrsDate);
          jModel.oData.EnhancedPensionDate = new Date(jModel.oData.EnhancedPensionDate);
          jModel.oData.NormalPensionBegda = new Date(jModel.oData.NormalPensionBegda);
          if (this.getView().byId("idenhancedstartdate").getDateValue() == null && this.getView().byId("idenhancedenddate").getDateValue() == null) {
            jModel.oData.EnhancedPensionEndda = null;
            jModel.oData.EnhancedPensionBegda = null;
          }
          else {
            jModel.oData.EnhancedPensionBegda = this.dateForSap(this.getView().byId("idenhancedstartdate").getDateValue());
            jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idenhancedenddate").getDateValue());
            // jModel.oData.EnhancedPensionEndda = null;
          }
          // jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idenhancedenddate").getDateValue());
          // jModel.oData.EnhancedPensionBegda = this.dateForSap(this.getView().byId("idAenhancedstartdate").getDateValue());
          // jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idAenhancedenddate").getDateValue());
          // jModel.oData.NormalPensionBegda = this.dateForSap(this.getView().byId("idANPdate").getDateValue());
        }
        //final attachment list - to be pushed with payload
        var level = this.getView().getModel("FPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (level != 3) {
          var Model = "Appr" + level + "AttachModel";
          var oModel = that.getView().getModel(Model);
          var oModelData = oModel.getData();
          var aFinalAttachArray = [];
          for (var k in oModelData) {
            var aAttachObj = {
              Pernr: jModel.oData.Pernr,
              RequestId: jModel.oData.RequestId,
              FileName: oModelData[k].Fname,
              Value: oModelData[k].Fdata,
              MimeType: oModelData[k].MimeType,
              ApproverLevel: level,
            };
            aFinalAttachArray.push(aAttachObj);
          }
          jModel.oData.PensionAttachment = aFinalAttachArray;
        }
        var oModel = this.getView().getModel("FPoData");
        jModel.oData.NormalPensionPercentage = Number(this.getView().byId("idnormalpenpayper").getValue());

        this.getView().getModel("FPoData").create("/PensionSet", jModel.oData, {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            // this.getView().byId("approve").setEnabled(false);
            // this.getView().byId("reject").setEnabled(false);
            this.refresh();

            if (this.status === "A") {
              // var message = "Request has been Approved Successfully";
              this.getView().byId("approve").setEnabled(false);
              this.getView().byId("reject").setEnabled(false);
              sap.m.MessageBox.success(
                "Request has been Approved Successfully", {
                title: "Information",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function (oAction) {
                  if (oAction === "OK") {
                    that.onNavBack();
                  }
                }
              });
            }
            else if (this.status === "S") {
              // var message = "Request has been Saved Successfully";
              sap.m.MessageBox.success(
                "Request has been Saved Successfully", {
                title: "Information",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function (oAction) {
                  if (oAction === "OK") {
                    that.fnGetCall(ReqId, Pernr);
                  }
                }
              });
            }
            else {
              // var message = "Request has been Rejected";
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
            }

          }.bind(this),
          error: function (oError) {
            sap.ui.core.BusyIndicator.hide();
            if (JSON.parse(oError.responseText).error.innererror.errordetails.length > 0) {
              sMsg = JSON.parse(oError.responseText).error.innererror.errordetails[0].message;
            } else {
              var sMsg = $(oError.responseText).find('message').first().text();
            }
            sap.m.MessageBox.error(sMsg);
          }
        });
      },

      onNavBack: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View1");
      }
    });
  });
