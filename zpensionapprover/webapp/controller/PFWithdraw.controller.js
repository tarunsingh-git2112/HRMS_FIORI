sap.ui.define([
    "sap/ui/core/mvc/Controller",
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
    function (Controller,Dialog, Label, Text, TextArea, Button, MobileLibrary) {
        "use strict";
        var PfNo,sOthersPerrn;
        return Controller.extend("zpensionapprover.controller.PFWithdraw", {
            onInit: function () {
                this.getOwnerComponent().getRouter().getRoute('PF').attachPatternMatched(this._onObjectMatched, this);   
               
            },
            _onObjectMatched :function(oEvent){
                var that = this;
                sap.ui.core.BusyIndicator.show();
                  this.getView().byId("idBtnApprove").setEnabled(true);
                var PfLocalMDL = new sap.ui.model.json.JSONModel();
                PfLocalMDL.setData([]);
                this.getView().setModel(PfLocalMDL, "PfLocalMDL");

                var AttachModel = new sap.ui.model.json.JSONModel();
                AttachModel.setData([]);
                this.getView().setModel(AttachModel, "AttachModel");

                this.Headerdata = [];
                // debugger;
                var ReqId = oEvent.getParameter('arguments').RequestId;
               // var ReqId = "PF2022030119523710331";
                var PerId = Number(oEvent.getParameter('arguments').PfNo).toString();
                //var PerId = "10331";
                //var PerId = "16893";
                
                this.getView().getModel("PFGraModel").read("/HEADERSet(Pernr='" + PerId + "',RequestId='" + ReqId + "')", {
                   
                    success: function (oData, response) {
                       // debugger;
                       sap.ui.core.BusyIndicator.hide();
                        this.Headerdata.push(oData);
                        this.getView().getModel("PfLocalMDL").setData(oData); 
                        var oLoansModel = new sap.ui.model.json.JSONModel([
                            {
                              "SrNo": "1",
                              "Loan": "LOANS AGAINST P.F",
                              "Branch": oData.BranchPfLoan,
                              "Balance": oData.LoansAPf
                            },
                            {
                              "SrNo": "2",
                              "Loan": "HOUSING LOAN",
                              "Branch": oData.BranchHouseLoan,
                              "Balance": oData.HousingLoan
                            },
                            {
                              "SrNo": "3",
                              "Loan": "VEHICLE LOAN",
                              "Branch": oData.BranchVehLoan,
                              "Balance": oData.VehicleLoan
                            },
                            {
                              "SrNo": "4",
                              "Loan": "LOAN FROM MAHABANK EMPLOYEES CREDIT CO-OP SOCIETY",
                              "Branch": oData.BranchCoopLoan,
                              "Balance": oData.LoanCreditCoopSo
                            },
                            {
                              "SrNo": "5",
                              "Loan": "CONSUMER LOAN",
                              "Branch": oData.BranchConLoan,
                              "Balance": oData.ConsumerLoan
                            },
                            {
                              "SrNo": "6",
                              "Loan": "EMPLOYEES CASH CREDIT",
                              "Branch": oData.EmpCashCredit,
                              "Balance": oData.EmpCashCredit
                            },
                            {
                              "SrNo": "7",
                              "Loan": "EDUCATION LOANS",
                              "Branch": oData.BranchEduLoan,
                              "Balance": oData.EducationLoans
                            },
                            {
                              "SrNo": "8",
                              "Loan": "OTHER LOANS IF ANY",
                              "Branch": oData.BranchOtherLoan,
                              "Balance": oData.OtherLoanIfAny
                            }
              
                          ]);
                          this.getView().setModel(oLoansModel, "oLoansModel");
                          var oBillsModel = new sap.ui.model.json.JSONModel([
                            {
                              "SrNo": "1",
                              "Advance": "T.A.BILLS",
                              "Branch": oData.BranchTaBill,
                              "Balance": oData.TaBills
                            },
                            {
                              "SrNo": "2",
                              "Advance": "L.F.C.BILL",
                              "Branch": oData.BranchLfcBill,
                              "Balance": oData.LfcBill
                            },
                            {
                              "SrNo": "3",
                              "Advance": "SALARY",
                              "Branch": oData.BranchSalBill,
                              "Balance": oData.Salary
                            },
                            {
                              "SrNo": "4",
                              "Advance": "FESTIVAL",
                              "Branch": oData.BranchFesBill,
                              "Balance": oData.Festival
                            },
                            {
                              "SrNo": "5",
                              "Advance": "OTHER IF ANY",
                              "Branch": oData.BranchOtherBill,
                              "Balance": oData.OtherIfAny
                            }
                          ]);
                          this.getView().setModel(oBillsModel, "oBillsModel");
                          var filters = [];
                          //var req = "PF2022012016263127849";
                         // filters.push(new sap.ui.model.Filter("ReqId", sap.ui.model.FilterOperator.EQ, req));
                          filters.push(new sap.ui.model.Filter("ReqId", sap.ui.model.FilterOperator.EQ, ReqId));
                          this.getView().getModel("PFGraModel").read("/AttachmentSet", {
                              filters: filters,
                              success: function (oData, response) {     
                                  this.getView().getModel("AttachModel").setData(oData.results);
                              }.bind(this),
                              error: function (error, response) {
                                 
                              }.bind(this)
          
                          });         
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
                                      that.onPressNavbutton();   
                                  }
                              }
                          });  
      
                    }.bind(this)

                });

            },
            onPressNavbutton: function () {
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("View1");
            },
            handleLinkPress:function(oEvent){
                var obj = oEvent.getSource().getBindingContext("AttachModel").getObject();
                window.open(obj.Uri);
            },
            onPressAppr:function(){
                var value ="A";
              this.onUpdatedata(value);
 
             },
             onUpdatedata: function (value) {
                var that = this;    
              sap.ui.core.BusyIndicator.show();
              this.getView().byId("idBtnApprove").setEnabled(false);
              this.Headerdata[0].RequestStatus = value;
              this.Headerdata[0].RejectionReason = "";
              var oModel = this.getView().getModel("PFGraModel");
                oModel.setUseBatch(false);
                oModel.create("/HEADERSet",this.Headerdata[0], {
                    success: function (oData, response) {
                        sap.ui.core.BusyIndicator.hide();
                        // that.getView().byId("idBtnApprove").setEnabled(true);
                        sap.m.MessageBox.success(
                            "Request has been Approved", {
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
                        that.getView().byId("idBtnApprove").setEnabled(true);
                        sap.m.MessageToast.show("Error");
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
                this.getView().byId("idBtnApprove").setEnabled(false);
                var value ="R";
                this.Headerdata[0].ApprovalStatus = value;
              this.Headerdata[0].RejectionReason = rejecttxt; 
              var oModel = this.getView().getModel("PFGraModel");
              oModel.setUseBatch(false);
              oModel.create("/HEADERSet",this.Headerdata[0], {
                  success: function (oData, response) {
                      sap.ui.core.BusyIndicator.hide();
                      sap.m.MessageBox.success(
                          "Request has been Rejected", {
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
                      that.getView().byId("idBtnApprove").setEnabled(true);
                      sap.m.MessageToast.show("Error");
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
                             that.onPressNavbutton();   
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
            }
        });
    });
