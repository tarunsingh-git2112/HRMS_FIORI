sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/MessageToast",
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
  function (Controller, JSONModel, MessageBox, MessageToast, Dialog, Label, Text, TextArea, Button, MobileLibrary) {
    "use strict";

    var that,
      iLoginPernr,
      iSwitchUserPernr,
      sReqId,
      oBackEndModel,
      oViewModel,
      oPLExitDetailsMDL,
      AttachModel;

    return Controller.extend("zpensionapprover.controller.pleExit", {
      onInit: function () {
        that = this;
        that.getOwnerComponent().getRouter().getRoute("pleExit").attachPatternMatched(that.onObjectMatched, that);
      },

      onObjectMatched: function (oEvent) {
        // var fnGetuser = sap.ushell.Container.getService("UserInfo").getUser().getId();
        // iLoginPernr = fnGetuser.substring(2, 7);
        iLoginPernr = oEvent.getParameter('arguments').PfNo;
        sReqId = oEvent.getParameter('arguments').RequestId;

        oBackEndModel = that.getOwnerComponent().getModel("PLEncashModel");

        oViewModel = new JSONModel({
          busyPage: false,
          BtnVisible: false
        });
        that.getView().setModel(oViewModel, "ViewModel");

        //AttachTable
        AttachModel = new JSONModel([]);
        that.getView().setModel(AttachModel, "AttachModel");

        oPLExitDetailsMDL = new JSONModel([]);
        that.getView().setModel(oPLExitDetailsMDL, "PLExitDetailsMDL");

        that.fnGetDetails();
      },
      
      fnGetDetails: async function () {
        oViewModel.setProperty("/busyPage", true);
        await new Promise((resolve, reject) => {
          oBackEndModel.read("/PlencashSet(Reqid='" + sReqId + "',Pernr='" + iLoginPernr + "')", {
            success: function (oData, response) {
              oPLExitDetailsMDL.setData(oData);
              if (oData.RFlag == "X") {
                that.getView().byId("idNote").setVisible(true);
              } else {
                that.getView().byId("idNote").setVisible(false);
              }
              
              if(oData.AttchFlag == true) {
                that._fnGetAttachment();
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

      //Attachment get function (11.10.2023)
      _fnGetAttachment: async function () {
        oViewModel.setProperty("/busyPage", true);
        await new Promise((resolve, reject) => {
          oBackEndModel.read("/AttachmentSet(Pernr='" + iLoginPernr + "',ReqId='" + sReqId + "',FileName='',Flag='')", {
            success: function (oData, response) {
              AttachModel.setData(oData);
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

      //Attachment Download
       //Creating a blob to store Value-base64 to open attachments locally
       base64ToBlob: function ( base64, type ) {
        const binStr = atob( base64 );
        const len = binStr.length;
        const arr = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            arr[ i ] = binStr.charCodeAt( i );
        }
        return new Blob( [ arr ], { type: type } );
      },

      
      handleAttachPress: function () {
        debugger;
        var obj = AttachModel.oData;
        if (obj.__metadata) {
        window.open("/sap/opu/odata/sap/ZTB_PL_ENCASH_EXIT_APPROVER_SRV/AttachmentSet(Pernr='" + obj.Pernr + "',ReqId='" + obj.ReqId + "',FileName='" + obj.FileName + "',Flag='A')/$value");
        }
            // if (obj.__metadata) {
            //     var Media = obj.__metadata.media_src,
            //     sMedia = Media.substring(Media.indexOf("/sap/"),Media.length),
            //     sFlg = "A";
            //     sMedia = sMedia.split('');

            //     sMedia.splice(169, 0, sFlg);

            //     sMedia = sMedia.join('');
            //     window.open(sMedia);
            // } 
            else {
                const blob = this.base64ToBlob( obj.Value, obj.MimeType );
                const url = URL.createObjectURL( blob );
                window.open(url);
            }
      },

      //Approve Button
      onPressApprove: function () {

        if (that.getView().byId("idCBox2").getSelected() === false) {
          sap.m.MessageBox.error("Tick the Check box to Approve the Request!");
          return;
        }

        oViewModel.setProperty("/BtnVisible", false);

        var self = this;
        var oView = self.getView();
        var oDialog = new Dialog({
          title: 'Approve PL Encashment on Exit',
          type: 'Message',
          content: [
            new Label({
              text: 'Approve Remarks',
              labelFor: 'approveDialogTextarea'
            }),
            new TextArea('approveDialogTextarea', {
              width: '100%',
              placeholder: 'Add note',
              maxLength: 250,
              showExceededText: true
            })
          ],
          beginButton: new Button({
            type: MobileLibrary.ButtonType.Accept,
            text: 'Approve',
            press: function () {
              self._sAprComments = sap.ui.getCore().byId('approveDialogTextarea').getValue();

              if (self._sAprComments.trim() === "") {
                sap.ui.getCore().byId('approveDialogTextarea').setValueState("Error");
              } else {
                sap.ui.getCore().byId('approveDialogTextarea').setValueState("None");
                oDialog.close();
                self.onPressApproveCall(self._sAprComments);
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

      onPressApproveCall: function (approvetxt) {
        oViewModel.setProperty("/busyPage", true);
        // Payload 
        var oPayload = {};

        oPayload = oPLExitDetailsMDL.oData;

        oPayload.ClaimStatus = "A";

        if (oPayload.CurrentApprovalLevel === '3') {
          oPayload.Approver3Comments = approvetxt;
        } else if (oPayload.CurrentApprovalLevel === '2') {
          oPayload.Approver2Comments = approvetxt;
        } else {
          oPayload.Approver1Comments = approvetxt;
        }

        oBackEndModel.setUseBatch(false);
        debugger;
        oBackEndModel.create(
          "/PlencashSet()", oPayload, {
          success: jQuery.proxy(this._fupdateApprSuccess, this),
          error: jQuery.proxy(this._fBackEndInvocationError1, this)
        });
      },

      // Submit Call Success
      _fupdateApprSuccess: function (oData, response) {
        oViewModel.setProperty("/busyPage", false);
        if (response.statusCode == "201") {
          sap.m.MessageBox.success("Request has been Approved", {
            title: "Success",
            actions: [sap.m.MessageBox.Action.OK],
            emphasizedAction: sap.m.MessageBox.Action.OK,
            onClose: function (oAction) {
              if (oAction === "OK") {
                that.getOwnerComponent().getRouter().navTo("View1");

              }
            }
          });
        } else {
          var sMsg = "Error occured at backend: unable to update";
          sap.m.MessageBox.error(sMsg, {
            title: "Error"
          });
        }
      },


      //Reject Button
      onPressReject: function () {

        oViewModel.setProperty("/BtnVisible", false);

        var self = this;
        var oView = self.getView();
        var oDialog = new Dialog({
          title: 'Reject PL Encashment on Exit',
          type: 'Message',
          content: [
            new Label({
              text: 'Reject Remarks',
              labelFor: 'rejectDialogTextarea'
            }),
            new TextArea('rejectDialogTextarea', {
              width: '100%',
              placeholder: 'Add note',
              maxLength: 250,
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
                self.onPressRejectCall(self._sAprComments);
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

      onPressRejectCall: function (rejecttxt) {
        oViewModel.setProperty("/busyPage", true);

        var oPayload = {};

        oPayload = oPLExitDetailsMDL.oData;

        oPayload.ClaimStatus = "R";

        if (oPayload.CurrentApprovalLevel === '3') {
          oPayload.Approver3Comments = rejecttxt;
        } else if (oPayload.CurrentApprovalLevel === '2') {
          oPayload.Approver2Comments = rejecttxt;
        } else {
          oPayload.Approver1Comments = rejecttxt;
        }

        oBackEndModel.setUseBatch(false);

        oBackEndModel.create(
          "/PlencashSet()", oPayload, {
          success: jQuery.proxy(this._fupdateRejSuccess, this),
          error: jQuery.proxy(this._fBackEndInvocationError1, this)
        });
      },

      _fupdateRejSuccess: function (oData, response) {
        oViewModel.setProperty("/busyPage", false);
        sap.m.MessageBox.success("Request has been Rejected", {
          title: "Information",
          actions: [MessageBox.Action.OK],
          emphasizedAction: sap.m.MessageBox.Action.OK,
          onClose: function (oAction) {
            if (oAction === "OK") {
              that.getOwnerComponent().getRouter().navTo("View1");
            }
          }
        });
      },

      _fBackEndInvocationError1: function (oData, response) {
        oViewModel.setProperty("/BtnVisible", true);
        oViewModel.setProperty("/busyPage", false);
        sap.m.MessageToast.show("Error");
        var sMsg;
        try {

          if (JSON.parse(oData.responseText)) {
            // sMsg = JSON.parse(oData.responseText).error.innererror.errordetails[0].message;
            sMsg = JSON.parse(oData.responseText).error.message.value;
          } else {
            sMsg = oData.responseText;
          }
        } catch (error) {
          sMsg = oData.responseText;
        }

        sap.m.MessageBox.error(sMsg, {
          title: "Error",
          actions: [MessageBox.Action.OK],
          emphasizedAction: sap.m.MessageBox.Action.OK,
          onClose: function (oAction) {
            if (oAction === "OK") {
              that.getOwnerComponent().getRouter().navTo("View1");
            }
          }
        });
      },

      onPressSwitchUser: function () {
        if (!that.SwitchUser) {
          that.SwitchUser = sap.ui.xmlfragment("SwitchUser",
            "zplencashexit.fragment.SwitchUser", that);
          that.getView().addDependent(that.SwitchUser);
        }
        that.SwitchUser.open();
        that.getView().byId("idSwitchUserBtn").setType("Emphasized");
        that.getView().byId("idSelfUserBtn").setType("Transparent");
      },

      onPressSwitchUserValueHelp: function () {
        if (!that.ValueHelp) {
          that.ValueHelp = sap.ui.xmlfragment("ValueHelp",
            "zplencashexit.fragment.ValueHelpDialogFilterbarWithSuggestions", that);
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
