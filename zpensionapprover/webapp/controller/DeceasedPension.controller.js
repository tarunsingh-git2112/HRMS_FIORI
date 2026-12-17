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
    var PfNo, that, SuspModel, excelContent = [];
    return Controller.extend("zpensionapprover.controller.DeceasedPension", {
      formatter: formatter,
      onInit: function () {
        that = this;
        this.getOwnerComponent().getRouter().getRoute('DeceasedPension').attachPatternMatched(this._onObjectMatched, this);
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

        var Appr3AttachModel = new sap.ui.model.json.JSONModel();
        Appr3AttachModel.setData([]);
        this.getView().setModel(Appr3AttachModel, "Appr3AttachModel");

      },
      onAfterRendering: function () {
        this.getView().byId("idPTS1").setMaxDate(new Date());
        this.getView().byId("idPTS3").setMaxDate(new Date());
        this.getView().byId("idPTS2").setMaxDate(new Date());
        this.getView().byId("approve").setVisible(false);
        this.getView().byId("reject").setVisible(false);
        this.getView().byId("idPrevious").setVisible(false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
      },
      onTabChange: function (oEvent) {
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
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
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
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
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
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
      _onObjectMatched: function (oEvent) {
        var that = this;
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", true);
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", false);
        var LOPModel = new sap.ui.model.json.JSONModel();
        LOPModel.setData([]);
        this.getView().setModel(LOPModel, "LOPModel");
        SuspModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(SuspModel, "SuspModel");
        var ReqId = oEvent.getParameter('arguments').RequestId;
        var Pernr = Number(oEvent.getParameter('arguments').PfNo).toString();
        sap.ui.core.BusyIndicator.show();
        this.getView().getModel("DPoData").read("/DeceasedSet(RequestId='" + ReqId + "',Pernr='" + Pernr + "')", {
          urlParameters: {
            "$expand": "SuspensionDate,LopDates,Attachment"
          },
          success: function (oData, response) {
            var DPLocalMDL = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(DPLocalMDL, "DPLocalMDL");
            this.getView().byId("idDecName").setValue(oData.PensionerName);
            this.getView().byId("idcadre").setValue(oData.PensionerCadre);
            this.getView().byId("idPensionAccount").setValue(oData.PensionBranch);
            this.getView().byId("idpayrate").setValue(oData.ApplicablePercentage);
            if (oData.CurrentApprovalLevel == "3") {
              this.getView().getModel("DPLocalMDL").setProperty("/NormalPensionPercentage", 100);
              this.getView().getModel("DPLocalMDL").setProperty("/EnhancedPensionPercentage", 100);
              this.getView().getModel("DPLocalMDL").setProperty("/LastBasicPension", oData.Pay50Per);
            }
            this.getView().getModel("LOPModel").setData(oData.LopDates.results);
            this.getView().getModel("SuspModel").setData(oData.SuspensionDate.results);
            var array = [], array1 = [], array2 = [], array3 = [], array4 = [];
            for (var i in oData.Attachment.results) {
              switch (oData.Attachment.results[i].ApproverLevel) {
                case "0":
                  array.push(oData.Attachment.results[i]);
                  break;
                case "1":
                  array1.push(oData.Attachment.results[i]);
                  break;
                case "2":
                  array2.push(oData.Attachment.results[i]);
                  break;
                case "3":
                  array3.push(oData.Attachment.results[i]);
                  break;
                case "4":
                  array4.push(oData.Attachment.results[i]);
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
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                break;
              case "3":
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                break;
              case "4":
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", true);
                break;
              default:
            }
            sap.ui.core.BusyIndicator.hide();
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
      onChangePensionDate: function (oEvent) {
        var date3 = oEvent.getSource().getDateValue();
        var yesterday = new Date(date3.getTime() - 864e5)
        this.getView().byId("idenhancedenddate").setDateValue(yesterday);
        this.getView().byId("idenhancedenddate").setDateValue(yesterday);
        this.getView().byId("idAenhancedenddate").setDateValue(yesterday);
      },
      refresh: function (oEvent) {
        this.getView().getModel("oGlobalModel").setProperty("/Appr1Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
        this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
      },
      onAddLOPItem: function (oEvent) {
        var Model = this.getView().getModel("LOPModel").getData();
        if (Model === undefined) {
          this.getView().getModel("LOPModel").setData([]);
        }
        var srno = this.getView().getModel("LOPModel").getData().length + 1;
        Model.push({
          Srno: srno,
          FromDate: null,
          ToDate: null,
          TotalDays: ""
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
        var endDate = oEvent.getSource().getBindingContext("LOPModel").getObject().ToDate;
        var startDate = oEvent.getSource().getBindingContext("LOPModel").getObject().FromDate;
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
              this.getView().getModel("LOPModel").setProperty(this.path + "/TotalDays", noofdays);
            } else {
              this.getView().getModel("LOPModel").setProperty(this.path + "/TotalDays", noofdays);
            }
          }
        }
      },

      onChangedateSuspension: function (oEvent) {
        var endDate = oEvent.getSource().getBindingContext("SuspModel").getObject().ToDate;
        var startDate = oEvent.getSource().getBindingContext("SuspModel").getObject().FromDate;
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
            this.path = oEvent.getSource().getBindingContext("SuspModel").getPath();
            if (diffInDays.toString().includes("-") === true) {
              this.getView().getModel("SuspModel").setProperty(this.path + "/TotalDays", noofdays);
            } else {
              this.getView().getModel("SuspModel").setProperty(this.path + "/TotalDays", noofdays);

            }
          }
        }
      },

      onAddSuspItem: function (oEvent) {
        var Model = this.getView().getModel("SuspModel").getData();
        var srno = Model.length + 1;
        Model.push({
          SrNo: srno,
          FromDate: null,
          ToDate: null,
          TotalDays: "",
        });
        this.getView().getModel("SuspModel").setData(Model);
        if (Model.length === 15) {
          this.getView().byId("idSuspAdd").setEnabled(false);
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
            // pay2 = parseFloat(pay2).toFixed(2);
            this.getView().byId("idhalfpay").setValue(parseFloat(pay2).toFixed(2));
            this.getView().byId("idbasicpension").setValue(parseFloat(pay2).toFixed(2));
          }

        }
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
            var value3 = Math.min(value1, value2);
            this.getView().byId("idenhancedpen").setValue(value3);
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
        this.getView().byId("idapppay").setValue(parseFloat(paypercentage).toFixed(2));

        var max1 = parseFloat(this.getView().byId("idapppay").getValue()).toFixed(2);
        var max2 = parseFloat(this.getView().byId("idminpen").getValue()).toFixed(2);
        if (max1 && max2) {
          var NormalPension = Math.max(max1, max2);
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


      onDeleteSuspItem: function (oEvent) {
        var selectedItem = this.getView()
          .byId("idSuspTable")
          .getSelectedItem()
          .getBindingContext("SuspModel")
          .getPath()
          .split("/")[1];
        var oModel = this.getView().getModel("SuspModel");

        var oData = oModel.getData();
        oData.splice(selectedItem, 1);
        for (var i = 0; i < oData.length; i++) {
          oData[i].SrNo = i + 1;
        }
        this.getView().getModel("SuspModel").setData(oData);
        this.getView().byId("idSuspTable").getSelectedItem().setSelected(false);
      },



      onChangeBox: function (oEvent) {
        if (oEvent.getSource().getSelected()) {
          oEvent.getSource().setValueState("None");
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
            var level = that.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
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

      onPressApprove: function () {
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (level == "1" ||
          level == "2") {
          var id = "idCheck" + level;
          if (!this.getView().byId(id).getSelected()) {
            this.getView().byId(id).setValueState("Error");
            var sMsg = "Please check the declaration checkbox to approve the request";
            sap.m.MessageBox.error(sMsg);
          } else {
            this.status = "A";
            if (this.validateLOP() &&
              this.validateSusp()) {
              this.updateRequest();
            }
          }

        } else {
          if (level == "3") {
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
      validateLOP: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        // var oResourceBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var flag = false;
        var items = this.getView().byId("idLOPTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("LOPModel").getObject();
            [obj.FromDate, obj.ToDate].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.FromDate:
                    items[i].getCells()[1].setValueState("Error");
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.ToDate:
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
              if (obj.FromDate > obj.ToDate) {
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
      },
      validateSusp: function () {
        var bCompact = !!this.getView().$().closest(".sapUiSizeCompact").length;
        var flag = false;
        var items = this.getView().byId("idSuspTable").getItems();
        if (items.length > 0) {
          for (var i = 0; i < items.length; i++) {
            var obj = items[i].getBindingContext("SuspModel").getObject();
            [obj.FromDate, obj.ToDate].every(function (item) {
              if (item == null ||
                item == "") {
                switch (item) {
                  case obj.FromDate:
                    items[i].getCells()[1].setValueState("Error");
                    var sMessage = "Please Select the Start date";
                    sap.m.MessageBox.error(
                      sMessage, {
                      styleClass: bCompact ? "sapUiSizeCompact" : ""
                    });
                    flag = true;
                    return false;
                  case obj.ToDate:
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
              if (obj.FromDate > obj.ToDate) {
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
      },
      onChangeComments: function (oEvent) {
        if (oEvent.getSource().getValue()) {
          oEvent.getSource().setValueState("None");
        }
      },

      onPressReject: function () {
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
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
      updateRequest: function () {
        sap.ui.core.BusyIndicator.show();
        var SubModel = this.getView().getModel("DPLocalMDL");
        var jModel = new sap.ui.model.json.JSONModel();
        var sData = SubModel.getJSON();
        jModel.setJSON(sData);
        jModel.oData.RequestStatus = this.status;
       
        if (jModel.oData.CurrentApprovalLevel == "3") {
          jModel.oData.NormalPensionBegda = this.dateForSap(this.getView().byId("idNPdate").getDateValue());
            jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idenhancedenddate").getDateValue());
        } else if (jModel.oData.CurrentApprovalLevel == "4") {
          jModel.oData.NormalPensionBegda =  this.dateForSap(this.getView().byId("idANPdate").getDateValue());
          jModel.oData.EnhancedPensionEndda = this.dateForSap(this.getView().byId("idAenhancedenddate").getDateValue());
        }
        jModel.oData.Dod7years = new Date(jModel.oData.Dod7years);
        jModel.oData.Attaining65YrsDate = new Date(jModel.oData.Attaining65YrsDate);
        jModel.oData.EnhancedPensionDate = new Date(jModel.oData.EnhancedPensionDate);
        jModel.oData.PensionerDateOfDeath = new Date(jModel.oData.PensionerDateOfDeath);
        jModel.oData.PensionerDateOfBirth = new Date(jModel.oData.PensionerDateOfBirth);
        jModel.oData.PensionerDateOfJoining = new Date(jModel.oData.PensionerDateOfJoining);
        jModel.oData.ApplicantDateOfBirth = new Date(jModel.oData.ApplicantDateOfBirth);
        if (jModel.oData.CurrentApprovalLevel == "2") {
          jModel.oData.PensionerDoj12Pts = this.dateForSap(this.getView().byId("idPTS2").getDateValue());
          jModel.oData.PensionerDoj13Pts = this.dateForSap(this.getView().byId("idPTS1").getDateValue());
          jModel.oData.PensionerDoj34Pts = this.dateForSap(this.getView().byId("idPTS3").getDateValue());
        } else {
          jModel.oData.PensionerDoj13Pts = new Date(jModel.oData.PensionerDoj13Pts);
          jModel.oData.PensionerDoj12Pts = new Date(jModel.oData.PensionerDoj12Pts);
          jModel.oData.PensionerDoj34Pts = new Date(jModel.oData.PensionerDoj34Pts);
        }
        
        //// Converted dates into edm.datetime in payload for lop and suspension dates
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (level === "2" || level === "3" || level === "4") {
          // jModel.oData.LopDates = this.getView().getModel("LOPModel").getData();
          // var jModel1 = new sap.ui.model.json.JSONModel();
          // var sData1 = this.getView().getModel("LOPModel").getJSON();
          // jModel1.setJSON(sData1);
          // jModel.oData.LopDates = jModel1.oData;
          for (let i = 0; i < jModel.oData.LopDates.results.length; i++) {
            jModel.oData.LopDates.results[i].FromDate = this.dateForSap(jModel.oData.LopDates.results[i].FromDate);
            jModel.oData.LopDates.results[i].ToDate = this.dateForSap(jModel.oData.LopDates.results[i].ToDate);
          }
          // jModel.oData.SuspensionDate = this.getView().getModel("SuspModel").getData();
          // var jModel1 = new sap.ui.model.json.JSONModel();
          // var sData1 = this.getView().getModel("SuspModel").getJSON();
          // jModel1.setJSON(sData1);
          // jModel.oData.LopDates = jModel1.oData;
          for (let i = 0; i < jModel.oData.SuspensionDate.results.length; i++) {
            jModel.oData.SuspensionDate.results[i].FromDate = this.dateForSap(jModel.oData.SuspensionDate.results[i].FromDate);
            jModel.oData.SuspensionDate.results[i].ToDate = this.dateForSap(jModel.oData.SuspensionDate.results[i].ToDate);
          }
        }

        //Attachments
        //final attachment list - to be pushed with payload
        // var oModel = this.getView().getModel("AttachmentModel");
        var level = this.getView().getModel("DPLocalMDL").getProperty("/CurrentApprovalLevel");
        if (level != 4) {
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
            };
            aFinalAttachArray.push(aAttachObj);
          }
          jModel.oData.Attachment = aFinalAttachArray;
        }
        var oModel = this.getView().getModel("DPoData");

        this.getView().getModel("DPoData").create("/DeceasedSet", jModel.oData, {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            this.getView().byId("approve").setEnabled(false);
            this.getView().byId("reject").setEnabled(false);
            this.refresh();
            if (this.status === "A") {
              var message = "Request has been Approved";
            } else {
              var message = "Request has been Rejected";
            }
            sap.m.MessageBox.success(
              message, {
              title: "Information",
              actions: [sap.m.MessageBox.Action.OK],
              onClose: function (oAction) {
                if (oAction === "OK") {
                  that.onNavBack();
                }
              }
            });
          }.bind(this),
          error: function (oError) {
            sap.ui.core.BusyIndicator.hide();
            if (JSON.parse(oError.responseText).error.innererror.errordetails.length > 0) {
              sMsg = JSON.parse(oError.responseText).error.innererror.errordetails[0].message;
            } else {
              var sMsg = $(oError.responseText).find('message').first().text();
            }
            // sap.m.MessageBox.error(sMsg);
            sap.m.MessageBox.error(
              sMsg, {
              title: "Error",
              actions: [sap.m.MessageBox.Action.OK],
              onClose: function (oAction) {
                if (oAction === "OK") {
                  // this.onNavBack();
                }
              }
            });
          }
        });
      },

      onNavBack: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View1");
      },
      onChangeEnhancedPer: function () {
        var paypercentage3 = Math.ceil(parseFloat(this.getView().byId("idenhpenper").getValue() * this.getView().byId("idenhancedpen").getValue() / 100).toFixed(2));
        this.getView().byId("idenhnet").setValue(parseFloat(paypercentage3).toFixed(2));
      },
    });
  });
