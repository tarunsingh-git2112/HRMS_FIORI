sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/Dialog",
  "sap/m/Label",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/m/Text",
  "sap/m/TextArea",
  "sap/m/MessageBox",
  "sap/m/Button",
  "sap/m/library",
  "zpensionapprover/model/formatter",
],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (Controller, Dialog, Label, Filter, FilterOperator, Text, TextArea, MessageBox, Button, MobileLibrary, formatter) {
    "use strict";
    var that, SuspModel, excelContent, PerId, ReqId, AttachModel, AttachmentModel, doctype, Path1, Value;
    return Controller.extend("zpensionapprover.controller.crsPension", {
      formatter: formatter,
      onInit: function () {
        that = this;
        this.getOwnerComponent().getRouter().getRoute('crsPension').attachPatternMatched(this._onObjectMatched, this);
      },
      _onObjectMatched: function (oEvent) {
        var that = this;
        this.custattacharray = [];

        sap.ui.core.BusyIndicator.show();

        var PLocalMDL = new sap.ui.model.json.JSONModel();
        PLocalMDL.setData([]);
        this.getView().setModel(PLocalMDL, "PLocalMDL");

        var PaydetailsMDL = new sap.ui.model.json.JSONModel();
        PaydetailsMDL.setData([]);
        this.getView().setModel(PaydetailsMDL, "PaydetailsMDL");

        var LOPModel = new sap.ui.model.json.JSONModel();
        LOPModel.setData([]);
        this.getView().setModel(LOPModel, "LOPModel");

        AttachModel = new sap.ui.model.json.JSONModel();
        AttachModel.setData([]);
        this.getView().setModel(AttachModel, "AttachModel");

        AttachmentModel = new sap.ui.model.json.JSONModel();
        AttachmentModel.setData([]);
        this.getView().setModel(AttachmentModel, "AttachmentModel");

        SuspModel = new sap.ui.model.json.JSONModel([]);
        this.getView().setModel(SuspModel, "SuspModel");


        this.Headerdata = [];
        ReqId = oEvent.getParameter('arguments').RequestId.split("-")[0];
        var oPensionType = oEvent.getParameter('arguments').RequestId.split("-")[1];
        var oPageId = this.getView().byId("page");
        if (oPensionType === "CRS PENSION") {
          oPageId.setTitle("CRS Pension Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",true);
        }
        else if (oPensionType === "SuperAnnuation") {
          oPageId.setTitle("Super Annuation Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",true);
        }
        else if (oPensionType === "VRS") {
          oPageId.setTitle("VRS Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",true);
        }
        else if (oPensionType === "RESIGNATION") {
          oPageId.setTitle("Resignation Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",false);
        }
        else if (oPensionType === "Compulsory Retirement Ser") {
          oPageId.setTitle("Compulsory Retirement Service Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",false);
        }
        else if (oPensionType === "Provisional Pension") {
          oPageId.setTitle("Provisional Pension Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",false);
        }
        else if (oPensionType === "Compassionate Allowance") {
          oPageId.setTitle("Compassionate Allowance Approval Screen");
          this.getView().getModel("oGlobalModel").setProperty("/visible",false);
        }
        // var ReqId = "PEN2022030809502323933";
        PerId = Number(oEvent.getParameter('arguments').PfNo).toString();
        // var PerId = "10331";
        this.fnGetCall(PerId, ReqId);
      },
      fnGetCall: function (PerId, ReqId) {
        this.getView().getModel("CRSModel").read("/HeaderSet(Pernr='" + PerId + "',RequestId='" + ReqId + "')", {
          urlParameters: {
            "$expand": "Pension,PayDetails,Attachment,SuspensionDate,LopDates"
          },
          // 10331
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            this.Headerdata.push(oData);
            this.getView().getModel("PLocalMDL").setData(oData);
            switch (oData.Pension.CurrentApprovalLevel) {
              case "1":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/ApprEditable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/EnableAttach", false);
                this.getView().getModel("oGlobalModel").setProperty("/EnableDelete", false);
                break;

              case "2":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/ApprEditable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                this.getView().getModel("oGlobalModel").setProperty("/EnableAttach", false);
                this.getView().getModel("oGlobalModel").setProperty("/EnableDelete", false);
                break;
              case "3":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/ApprEditable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", false);
                break;
              case "4":
                this.getView().getModel("oGlobalModel").setProperty("/Appr1Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Editable", false);
                this.getView().getModel("oGlobalModel").setProperty("/ApprEditable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Editable", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr2Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr3Visible", true);
                this.getView().getModel("oGlobalModel").setProperty("/Appr4Visible", true);
                break;
              default:
            }
            this.getView().getModel("PaydetailsMDL").setData(oData.PayDetails.results);
            this.getView().getModel("AttachModel").setData(oData.Attachment.results);
            this.getView().getModel("LOPModel").setData(oData.LopDates.results);
            this.getView().getModel("SuspModel").setData(oData.SuspensionDate.results);
            this.getView().byId("idinput").setValue(oData.Pension.RowsTotal);
            this.getView().byId("idAvg").setValue(oData.Pension.AvgRowTotal);
            this.getView().byId("idPensBasic").setValue(oData.Pension.PensionBasic);
            this.getView().byId("idCommBasic").setValue(oData.Pension.CommutationBasic);
            this.getView().byId("idCommAmount").setValue(oData.Pension.CommutationAmount);
            this.getView().byId("idPercentage").setValue(oData.Pension.Percentage);
            this.Percentage = oData.Pension.Percentage;
            this.getView().byId("idPerPensBasic").setValue(oData.Pension.PercentagePensionBasic);
            this.getView().byId("idAge").setDateValue(oData.Pension.FamilyAge);
            if (oData.FamilyBomEmployee == "Yes") {
              this.getView().byId("idFamPernr").setVisible(false);
              this.getView().byId("idLabFamPernr").setVisible(false);
            }
            if (oData.InputFlag === true) {
              this.getView().byId("idPercentage").setEditable(true);
              this.getView().byId("idAdd").setEnabled(true);
              this.getView().byId("idDelete").setEnabled(true);
            } else {
              this.getView().byId("idPercentage").setEditable(false);
              this.getView().byId("idAdd").setEnabled(false);
              this.getView().byId("idDelete").setEnabled(false);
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

      //Can't edit the dates manually (Mandatory use of datepicker)
      onAfterRendering: function () {
        this.onRegexChange();
      },

      //Mouse scroll off for punishment list fields

      onRegexChange: function () {
        that = this;

        ["idPensionAccount", "idMobileNo"].forEach(function (item, index) {

          that.getView().byId(item).attachBrowserEvent("mousewheel", function (oEvent) {

            oEvent.preventDefault();

          });
        });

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

      //Fraction validation (24.11.2023)
      onChangeFraction: function (oEvent) {
        var numerator = Number(this.getView().byId("idF1").getValue());
        var denominator = Number(this.getView().byId("idF2").getValue());
        if (isNaN(numerator)) {
          this.getView().byId("idF1").setValueState("Error");
          var sMessage =
            "Please enter a valid number in the numerator";
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error(sMessage, {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });

        } else {
          if (isNaN(denominator)) {
            this.getView().byId("idF2").setValueState("Error");
            var sMessage =
              "Please enter a valid number in the denominator";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
          } else if (numerator == 0 && denominator == 0) {
            this.getView().byId("idCommBasic").setValue(0);
            this.getView().byId("idCommAmount").setValue(0);
          }
          else {
            if ((numerator) && (denominator)) {
              if (Math.abs(numerator / denominator) > (1 / 3)) {
                this.getView().byId("idF1").setValueState("Error");
                this.getView().byId("idF2").setValueState("Error");
                var sMessage =
                  "Commuted pension cannot exceed 1/3rd of the total pension.";
                var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
                  .length;
                sap.m.MessageBox.error(sMessage, {
                  styleClass: bCompact ? "sapUiSizeCompact" : "",
                });
                this.getView().byId("idF1").setValue("");
                this.getView().byId("idF2").setValue("");
              } else {
                this.getView().byId("idF1").setValueState("None");
                this.getView().byId("idF2").setValueState("None");
                this.fnCommutationBasic();
              }
            }
            else{
              this.getView().byId("idCommBasic").setValue(0);
              this.getView().byId("idCommAmount").setValue(0);
            }
          }

        }

      },

      //Change (24.07.2023)
      onPressPreview: function () {

        var opdfViewer = new sap.m.PDFViewer();
        var sServiceURL = this.getView().getModel("CRSModel").sServiceUrl;
        var sSource = sServiceURL + "/AttachmentSet(Pernr='" + PerId + "',RequestId='" + ReqId + "',FileName='SanctionLetterPreview')/$value";
        opdfViewer.setSource(sSource);
        opdfViewer.setShowDownloadButton(false);
        opdfViewer.setTitle("Sanction Letter");
        opdfViewer.open();
      },

      //Change (24.07.2023)
      onPressSave: function () {
        var value = "S";
        this.onUpdatedata(value);
      },

      onPressAppr: function () {
        var value = "A";
        this.onUpdatedata(value);
      },

      onUpdatedata: function (value) {
        var that = this;
        sap.ui.core.BusyIndicator.show(0);
        if (value === "A") {
          this.getView().byId("idBtnApprove").setEnabled(false);
        }

        this.Headerdata[0].Pension.RequestStatus = value;
        this.Headerdata[0].Pension.RejectionReason = "";
        this.Headerdata[0].Pension.RowsTotal = this.getView().byId("idinput").getValue();
        this.Headerdata[0].Pension.AvgRowTotal = this.getView().byId("idAvg").getValue();
        this.Headerdata[0].Pension.PensionBasic = this.getView().byId("idPensBasic").getValue();
        this.Headerdata[0].Pension.CommutationBasic = this.getView().byId("idCommBasic").getValue();
        this.Headerdata[0].Pension.CommutationAmount = this.getView().byId("idCommAmount").getValue();
        this.Headerdata[0].Pension.Percentage = this.getView().byId("idPercentage").getValue();
        this.Headerdata[0].Pension.PercentagePensionBasic = this.getView().byId("idPerPensBasic").getValue();
        this.Headerdata[0].Pension.FamilyAge = this.getView().byId("idAge").getDateValue();
        this.Headerdata[0].Pension.PensionFraction = Number(this.getView().byId("idF1").getValue());
        this.Headerdata[0].Pension.FractionPension2 = Number(this.getView().byId("idF2").getValue());

        if (this.Headerdata[0].LopDates.results.length > 0) {
          // for (var i = 0; i < this.Headerdata[0].LopDates.results.length; i++) {
          //   this.Headerdata[0].LopDates.results[i].FromDate = this.dateForSap(this.Headerdata[0].LopDates.results[i].FromDate);
          //   this.Headerdata[0].LopDates.results[i].ToDate = this.dateForSap(this.Headerdata[0].LopDates.results[i].ToDate);
          // }
          this.Headerdata[0].LopDates.results = this.getView().getModel("LOPModel").oData;
          for (var i = 0; i < this.getView().getModel("LOPModel").oData.length; i++) {
            this.Headerdata[0].LopDates.results[i].FromDate = this.dateForSap(this.getView().getModel("LOPModel").oData[i].FromDate);
            this.Headerdata[0].LopDates.results[i].ToDate = this.dateForSap(this.getView().getModel("LOPModel").oData[i].ToDate);
          }
        }
        if (this.Headerdata[0].SuspensionDate.results.length > 0) {
          // for (var i = 0; i < this.Headerdata[0].SuspensionDate.results.length; i++) {
          //   this.Headerdata[0].SuspensionDate.results[i].FromDate = this.dateForSap(this.Headerdata[0].SuspensionDate.results[i].FromDate);
          //   this.Headerdata[0].SuspensionDate.results[i].ToDate = this.dateForSap(this.Headerdata[0].SuspensionDate.results[i].ToDate);
          // }
          this.Headerdata[0].SuspensionDate.results = this.getView().getModel("SuspModel").oData;
          for (var i = 0; i < this.getView().getModel("SuspModel").oData.length; i++) {
            this.Headerdata[0].SuspensionDate.results[i].FromDate = this.dateForSap(this.getView().getModel("SuspModel").oData[i].FromDate);
            this.Headerdata[0].SuspensionDate.results[i].ToDate = this.dateForSap(this.getView().getModel("SuspModel").oData[i].ToDate);
          }
        }

        if (this.Headerdata[0].Attachment.results.length > 0) {
          for (var i = 0; i < this.Headerdata[0].Attachment.results.length; i++) {
            delete this.Headerdata[0].Attachment.results[i].EnableDelete;
            delete this.Headerdata[0].Attachment.results[i].EnableAttach;
          }
        }

        // //Attachments
        // var oUploadCollection = this.getView().byId("UploadCollection");
        // var cFiles = oUploadCollection.getItems().length;
        // var uploadInfo = cFiles + " file(s)";
        // //Remove deleted Attachments
        // var UI_items = oUploadCollection.getItems();
        // var oModelData = this.getView().getModel("AttachmentModel").getData();

        // var oModel = this.getView().getModel("AttachmentModel");
        // var oModelData = oModel.getData();
        // var aFinalAttachArray = [];
        // for (var k = 0; k < oModelData.length; k++) {
        //   var aAttachObj = {
        //     Pernr: this.Headerdata[0].Pernr,
        //     RequestId: this.Headerdata[0].RequestId,
        //     FileName: oModelData[k].Fname,
        //     Value: oModelData[k].Fdata,
        //     MimeType: oModelData[k].Ftype,
        //     DocType: oModelData[k].DocType,
        //   };
        //   aFinalAttachArray.push(aAttachObj);
        // }
        // this.Headerdata[0].Attachment = aFinalAttachArray;
        var oModel = this.getView().getModel("CRSModel");
        oModel.setUseBatch(false);
        oModel.create("/HeaderSet", this.Headerdata[0], {
          success: function (oData, response) {
            sap.ui.core.BusyIndicator.hide();
            if (value === "A") {
              that.getView().byId("idBtnApprove").setEnabled(true);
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
            } else { //Saved message (24.07.2023)
              sap.m.MessageBox.success(
                "Request has been Saved Successfully", {
                title: "Information",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function (oAction) {
                  if (oAction === "OK") {
                    that.fnGetCall(PerId, ReqId);
                  }
                }
              });
            }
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
        this.Headerdata[0].Pension.PensionFraction = Number(this.getView().byId("idF1").getValue());
        this.Headerdata[0].Pension.FractionPension2 = Number(this.getView().byId("idF2").getValue());

        var oModel = this.getView().getModel("CRSModel");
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
              // that.onNavBack();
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
        var Media = obj.__metadata.media_src;
        var sMedia = Media.substring(Media.indexOf("/sap/"), Media.length);
        window.open(sMedia);
      },

      onNavBack: function () {
        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        oRouter.navTo("View1");
      },
      onAddItem: function (oEvent) {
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
        var oModelData = this.getView().getModel("PaydetailsMDL").getData();
        // var oModelLength = oModelData.length;

        var path = oEvent.getSource().getBindingContext("PaydetailsMDL").getPath();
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
        this.getView().getModel("PaydetailsMDL").setProperty(path + "/RowTotal", parseFloat(oRowTotal).toFixed(2));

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
        var oActiveYears = parseFloat(this.getView().getModel("PLocalMDL").getData().Pension.ActiveServiceYears);
        if (oActiveYears >= 33) {
          this.getView().byId("idPensBasic").setValue(Math.ceil(this.oAvgAMount / 2).toFixed(2));
          this.getView().byId("idPerPensBasic").setValue(Math.ceil(this.getView().byId("idPensBasic").getValue() * (100 / 100)).toFixed(2));
          this.fnCommutationBasic();
        } else if (oActiveYears < 33) {
          this.getView().byId("idPensBasic").setValue(Math.ceil((this.oAvgAMount / 2 * oActiveYears) / 33).toFixed(2));
          this.getView().byId("idPerPensBasic").setValue(Math.ceil(this.getView().byId("idPensBasic").getValue() * (100 / 100)).toFixed(2));
          this.fnCommutationBasic();
        }
      },
      fnCommutationBasic: function () {
        var pensionFraction = Number(this.getView().getModel("PLocalMDL").getData().Pension.PensionFraction);
        var pensionFraction2 = Number(this.getView().getModel("PLocalMDL").getData().Pension.FractionPension2);
        var commutationBasic = Math.floor((parseFloat(this.getView().byId("idPensBasic").getValue()) * parseFloat(pensionFraction)) / parseFloat(pensionFraction2));
        if (commutationBasic !== NaN) {
          this.getView().byId("idCommBasic").setValue(commutationBasic.toFixed(2));
        }
        //  else if (commutationBasic == 0) {
        //   this.getView().byId("idCommBasic").setValue("0");
        // }
        else {
          this.getView().byId("idCommBasic").setValue(0);
        }

        this.fnCommutationAmount();
      },
      fnCommutationAmount: function () {
        var commutationFractor = parseFloat(this.getView().getModel("PLocalMDL").getData().Pension.CommutationFactor);
        var CommutationAmount = Math.ceil(this.getView().byId("idCommBasic").getValue() * 12 * commutationFractor);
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
      fnChangePercentage: function (oEvent) {
        var oPercentage = this.getView().byId("idPercentage").getValue();
        if (isNaN(oPercentage) || oPercentage == "") {
          sap.m.MessageBox.show("Please enter a valid percentage");
        } else {
          if (oPercentage <= 100) {
            // if (oPercentage !== this.getView().getModel("PLocalMDL").getData().Pension.Percentage) {
            var oPercentageBasicPay = this.getView().byId("idPerPensBasic").getValue();
            var finalPercentangeBasicPay = parseFloat(oPercentage / this.Percentage) * oPercentageBasicPay;
            var commutationBasic = this.getView().byId("idCommBasic").getValue();
            commutationBasic = Math.floor(parseFloat(oPercentage / this.Percentage) * commutationBasic);
            this.getView().byId("idCommBasic").setValue(commutationBasic.toFixed(2));
            var commutationAmount = this.getView().byId("idCommAmount").getValue();
            commutationAmount = parseFloat(oPercentage / this.Percentage) * commutationAmount;
            this.getView().byId("idCommAmount").setValue(Math.round(commutationAmount).toFixed(2));
            this.getView().byId("idPerPensBasic").setValue(Math.ceil(finalPercentangeBasicPay).toFixed(2));
            this.Percentage = oPercentage;
          } else {
            sap.m.MessageBox.show("Percentage value should not be higher than 100")
          }
        }
      },
      fnDateChange: function (oEvent) {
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
        this.getView().getModel("SuspModel").refresh;
        // this.getView().byId("idSuspTable").getSelectedItem().setSelected(false);
      },


      onChangedate: function (oEvent) {
        var endDate = oEvent.getSource().getBindingContext("LOPModel").getObject().ToDate;
        var startDate = oEvent.getSource().getBindingContext("LOPModel").getObject().FromDate;
        if ((endDate) && (startDate)) {
          if ((Date.parse(endDate) < Date.parse(startDate))) {
            sap.m.MessageBox.show("End date should be greater than Start date");
          }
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
            // this.getView().getModel("LOPModel").setProperty(this.path + "/FromDate",date1.getTime()+ 86400000);
            // this.getView().getModel("LOPModel").setProperty(this.path + "/ToDate",date2.getTime()+ 86400000);

          }
        }
      },

      onChangedateSuspension: function (oEvent) {
        var endDate = oEvent.getSource().getBindingContext("SuspModel").getObject().ToDate;
        var startDate = oEvent.getSource().getBindingContext("SuspModel").getObject().FromDate;
        if ((endDate) && (startDate)) {
          if ((Date.parse(endDate) < Date.parse(startDate))) {
            sap.m.MessageBox.show("End date should be greater than Start date");
          }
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
            // this.getView().getModel("SuspModel").setProperty(this.path + "/FromDate",date1.getTime()+ 86400000);
            // this.getView().getModel("SuspModel").setProperty(this.path + "/ToDate",date2.getTime()+ 86400000);
          }
        }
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
          oData[i].Srno = i + 1;
        }
        this.getView().getModel("LOPModel").setData(oData);
        this.getView().getModel("LOPModel").refresh();
        // this.getView().byId("idLOPTable").getSelectedItem().setSelected(false);
      },





      // onPressAttach: function (oEvent) {
      //   var doctype = oEvent
      //     .getSource()
      //     .getBindingContext("AttachModel")
      //     .getObject().DocumentType;
      //   this.doctype = oEvent
      //     .getSource()
      //     .getBindingContext("AttachModel")
      //     .getObject().DocumentType;
      //   this.path = oEvent
      //     .getSource()
      //     .getBindingContext("AttachModel")
      //     .getPath();
      //   var Atachflag = this.getView()
      //     .getModel("AttachModel")
      //     .getProperty(this.path).Attachment;
      //   if (Atachflag === "true") {
      //     var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
      //       .length;
      //     sap.m.MessageBox.error("Allow only one Attachment", {
      //       styleClass: bCompact ? "sapUiSizeCompact" : "",
      //     });
      //     return;
      //   }

      //   if (!this._AttacmentDialog) {
      //     this._AttacmentDialog = sap.ui.xmlfragment(
      //       "Attach",
      //       "bom.hrms.pensionapprover.pensionapprover.Fragment.CustomAttachments",
      //       this
      //     );
      //     this.getView().addDependent(this._AttacmentDialog);
      //   }
      //   this._AttacmentDialog.open();
      // },

      onPressAttach: function (oEvent) {
        doctype = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getObject().DocType;
        Path1 = oEvent.getSource().getBindingContext("AttachModel").getPath().split("/")[1];
        this.doctype = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getObject().DocType;
        this.path = oEvent
          .getSource()
          .getBindingContext("AttachModel")
          .getPath();
        var Atachflag = this.getView()
          .getModel("AttachModel")
          .getProperty(this.path).Attachment;
        if (Atachflag === "true") {
          var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
            .length;
          sap.m.MessageBox.error("Allow only one Attachment", {
            styleClass: bCompact ? "sapUiSizeCompact" : "",
          });
          return;
        }

        if (!this._AttacmentDialog) {
          this._AttacmentDialog = sap.ui.xmlfragment(
            "Attach",
            "zpensionapprover.Fragment.CustomAttachments",
            this
          );
          this.getView().addDependent(this._AttacmentDialog);
        }
        this._AttacmentDialog.open();
      },

      onChangeFile: function (oEvent) {
        var oUploadCollection = oEvent.getSource();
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
            ftype1 = "image/jpeg";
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
            Value = base64;
            var xfdata = {
              Linum: Linum.toString(),
              Fname: fname.toString(),
              Ftype: ftype1.toString(),
              Fdata: base64,
              MimeType: ftype,
              DocType: doctype,
            };
            filedata.push(xfdata);
            excelContent.push(filedata);
            // aUploadedAtttachArray.push(xfdata);
            var oModel = that.getView().getModel("AttachmentModel");
            var oModelData = oModel.getData();
            oModelData.push(xfdata);

            that.getView().getModel("AttachModel").setProperty(Path1 + "/FileName", fname.toString());
            that.getView().getModel("AttachModel").setProperty(Path1 + "/MimeType", ftype1.toString());
            that.getView().getModel("AttachModel").setProperty(Path1 + "/Value", Value);
            AttachModel.refresh();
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

      // handleFileSelect: function (evt) {
      //   this.doctype = evt.getSource().getBindingContext("AttachModel").getObject().DocumentType;
      //   var ftype1;
      //   var filedata = [];
      //   var j = 0;
      //   var files = evt.getParameters().files;
      //   for (var i = 0; i < files.length; i++) {
      //     var file = files[i];
      //     var reader = new FileReader();
      //     var Linum = j;
      //     var fname = file.name;
      //     var ftype = file.type;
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
      //         Linum: Linum.toString(),
      //         Fname: fname.toString(),
      //         Ftype: ftype1.toString(),
      //         Fdata: base64,
      //         MimeType: ftype,
      //         doctype: this.doctype,
      //       };
      //       if (ftype.includes('image')) {
      //         filedata.push(xfdata);
      //         excelContent.push(filedata);
      //         // aUploadedAtttachArray.push(xfdata);
      //         var oModel = that.getView().getModel("AttachmentModel");
      //         var oModelData = oModel.getData();
      //         oModelData.push(xfdata);
      //       }
      //     };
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

      // handleSaveAttachments: function (oEvent) {
      //   debugger;
      //   this.doctype = this.getView().getModel("AttachModel").getData()[0].DocType;

      //   var oUploadCollection = sap.ui.core.Fragment.byId(
      //     "Attach",
      //     "UploadCollection"
      //   );
      //   var Data = oUploadCollection.FUEl.files[0];

      //   var oDataModel = this.getView().getModel();
      //   if (this.doctype === "Photograph of the Pensioner") {
      //     if (Data.type.substring(0, 5) !== "image") {
      //       var sMessage = "Please select a valid image";
      //       var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
      //         .length;
      //       sap.m.MessageBox.error(sMessage, {
      //         styleClass: bCompact ? "sapUiSizeCompact" : "",
      //       });

      //       return;
      //     }

      //     this.custattacharray.push({
      //       path: this.path,
      //     });

      //     var oUploadCollection = sap.ui.core.Fragment.byId(
      //       "Attach",
      //       "UploadCollection"
      //     );
      //     var Data = oUploadCollection.FUEl.files[0];
      //     var path = URL.createObjectURL(Data);
      //     // this.image.setSrc(path);
      //   }
      //   debugger;
      //   var attachments = [];
      //   attachments.push(Data);

      //   var pernr = this.getView().getModel("PLocalMDL").getProperty("/Pernr");
      //   oUploadCollection.setValue("");
      //   this._AttacmentDialog.close();

      //   this.getView()
      //     .getModel("AttachModel")
      //     .setProperty(this.path + "/FileName", attachments[0].name);

      //   this.getView()
      //     .getModel("AttachModel")
      //     .setProperty(this.path + "/EnableDelete", true);
      //   this.getView()
      //     .getModel("AttachModel")
      //     .setProperty(this.path + "/EnableAttach", false);
      // },

      handleSaveAttachments: function (oEvent) {
        this.custattacharray.push({
          path: this.path,
        });
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        var Data = oUploadCollection.FUEl.files[0];

        var oDataModel = this.getView().getModel();
        if (this.doctype === "Photograph of the Pensioner") {
          if (Data.type.substring(0, 5) !== "image") {
            var sMessage = "Please select a valid image";
            var bCompact = !!that.getView().$().closest(".sapUiSizeCompact")
              .length;
            sap.m.MessageBox.error(sMessage, {
              styleClass: bCompact ? "sapUiSizeCompact" : "",
            });
            return;
          }

          var oUploadCollection = sap.ui.core.Fragment.byId(
            "Attach",
            "UploadCollection"
          );
          var Data = oUploadCollection.FUEl.files[0];
          var path = URL.createObjectURL(Data);
          // this.image.setSrc(path);
        }

        var attachments = [];
        attachments.push(Data);

        var pernr = this.getView().getModel("PLocalMDL").getProperty("/Pernr");
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();
        this._AttacmentDialog.destroy();
        this._AttacmentDialog = null;

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/FileName", attachments[0].name);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/MimeType", attachments[0].type);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/Value", Value);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableDelete", true);

        this.getView()
          .getModel("AttachModel")
          .setProperty(this.path + "/EnableAttach", false);
      },

      handleCloseAttachments: function () {
        var oUploadCollection = sap.ui.core.Fragment.byId(
          "Attach",
          "UploadCollection"
        );
        oUploadCollection.setValue("");
        this._AttacmentDialog.close();
        this._AttacmentDialog.destroy();
        this._AttacmentDialog = null;
      },


      // Delete Attachment
      onDeleteFile: function (oEvent) {
        var path = oEvent.getSource().getBindingContext("AttachModel").getPath();
        var accModel = this.getView().getModel("AttachmentModel");
        var accData = accModel.getData();
        for (var i in accData) {
          var name = this.getView().getModel("AttachModel").getProperty(path + "/FileName");
          if (accData[i].Fname === name) {
            accData.splice(i, 1);
          }
        }
        this.getView().getModel("AttachModel").setProperty(path + "/FileName", "");
        this.getView().getModel("AttachModel").setProperty(path + "/Value", "");
        this.getView().getModel("AttachModel").setProperty(path + "/MimeType", "");
        this.getView().getModel("AttachModel").setProperty(path + "/EnableDelete", false);
        this.getView().getModel("AttachModel").setProperty(path + "/EnableAttach", true);
        // AttachModel.refresh();
      },

      // Branch F4 help
      onConfirmBranch: function (oEvent) {
        var value = oEvent.getSource().getBindingContext("BranchHelpData").getProperty("ZbranchText");
        this.getView().byId("idBranch").setValue(value);
        this._oValueHelpDialogBranch.destroy();
      },

      // f4 cancel functionality
      fnCancel: function () {
        this._oValueHelpDialog.destroy();
        this.CompanyCode = "*";
        this.branch = "N";
        this.zone = "N";
      },

      // VAlue Help for Branch
      onValueHelpWithSuggestionsRequestedBranch: function (oEvent) {

        this.oValueHelpModel = this.getOwnerComponent().getModel("ValueHelpData");
        this._oValueHelpDialogBranch = sap.ui.xmlfragment("EmpFrag",
          "zpensionapprover.Fragment.BranchValueHelp",
          this
        );
        this.getView().addDependent(this._oValueHelpDialogBranch);
        this.EmpInput = oEvent.getSource();
        this._oValueHelpDialogBranch.open();

      },

      fnCancelBranch: function () {
        this._oValueHelpDialogBranch.destroy();
      },

      // Seach for Branch 
      onSearchBranchDescription: function (oEvent) {
        var sValue = oEvent.mParameters.newValue;
        var sValue1 = sValue.toUpperCase();
        var aFiltersDesc = [];
        aFiltersDesc.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "ZbranchText", operator: sap.ui.model.FilterOperator.Contains, value1: sValue1 })
          ],

        }));
        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: 'BranchHelpData>/ZhrSrchBranchSet',
          filters: aFiltersDesc,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      },

      // onSearch function for F4
      onSearchBranch: function (oEvent) {
        // var sValue = oEvent.getParameter("value");
        var sValue = oEvent.mParameters.newValue;
        var aFilters = [];
        aFilters.push(new sap.ui.model.Filter({
          filters: [
            new sap.ui.model.Filter({ path: "Zbbranch", operator: sap.ui.model.FilterOperator.Contains, value1: sValue }),
          ],
          // and: true
        }));

        sap.ui.core.Fragment.byId("EmpFrag", "idtable").bindItems({
          path: 'BranchHelpData>/ZhrSrchBranchSet',
          filters: aFilters,
          template: sap.ui.core.Fragment.byId("EmpFrag", "template").clone(),
          templateShareable: false,
        });
      }
    });
  });
