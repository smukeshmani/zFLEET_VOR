var vorId = "";
var attType = "";
var msg = "";
sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
	'sap/m/MessagePopover',
	'sap/m/MessageBox',
	'sap/m/MessagePopoverItem',
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast"
], function (Controller, Fragment, Filter, MessagePopover, MessageBox, MessagePopoverItem, FilterOperator, MessageToast) {
	"use strict";

	return Controller.extend("vor.zfleet.controller.VOR", {
		onInit: function () {

		},

		postFileToBackend: function (vorId1, attType1, filename, filetype, content) {
			var payload = {
				"zvor_id": vorId1,
				"Ztype": attType1,
				"Content": content,
				"Filename": filename,
				"Filetype": filetype

			};

			var oModel = this.getView().getModel();
			oModel.create("/attachmentsSet",
				payload, {
					success: function (oData, response) {
						msg = "File Has been Uploaded!!";
						sap.m.MessageBox.alert(
							msg, {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);
					},
					error: function (oError) {
						msg = "File Has been Uploaded!!";
						sap.m.MessageBox.alert(
							msg, {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);

					}
				});
		},

		onSaveFront1: function (oEvent) {
			var oFileUploader = " ";

			var a = oEvent.getParameters();
			var c = a.id;
			var b = c.split('--');
			var id = b[2];
			var ApprovalLvl1 = "";
			if (id === "onSaveFront1") {
				attType = 'AT1';
				oFileUploader = this.getView().byId("idfront1");
			}

			if (id === "onSaveFront2") {
				attType = 'AT2';
				oFileUploader = this.getView().byId("idfront2");
			}

			if (id === "onSaveBack1") {
				attType = 'AT3';
				oFileUploader = this.getView().byId("idback1");
			}

			if (id === "onSaveBack2") {
				attType = 'AT4';
				oFileUploader = this.getView().byId("idback2");
			}

			if (id === "onSaveRight1") {
				attType = 'AT5';
				oFileUploader = this.getView().byId("idRight1");
			}

			if (id === "onSaveLeft2") {
				attType = 'AT6';
				oFileUploader = this.getView().byId("idRight2");
			}

			if (id === "onSaveLeft3") {
				attType = 'AT7';

				oFileUploader = this.getView().byId("idLeft1");
			}

			if (id === "onSaveAdd1") {
				attType = 'AT8';
				oFileUploader = this.getView().byId("idLeft2");
			}

			if (id === "onSaveAdd3") {
				attType = 'AT9';

				oFileUploader = this.getView().byId("idAdd1");
			}

			if (id === "onSaveAdd2") {
				attType = 'AT10';
				oFileUploader = this.getView().byId("idAdd2");
			}

			var that = this;
			var domRef = oFileUploader.getFocusDomRef();
			if (domRef.files.length !== 0) {
				var file = domRef.files[0];

				that.filenameLicense = file.name;
				that.filetypeLicense = file.type;
				// this.getView().byId("fileUploader").setValueState(sap.ui.core.ValueState.None);
				var reader = new FileReader();

				reader.onload = function (e) {
					var vContent = e.currentTarget.result.replace("data:" + file.type + ";base64,", "");
					that.postFileToBackend(vorId, attType, that.filenameLicense, that.filetypeLicense, vContent);
				};

				reader.readAsDataURL(file);
			}
		},
		onSubmit: function () {
			debugger;
			this.zrecord = this.getView().byId("ID").getValue();
			this.tuckid = this.getView().byId("idTruckId").getValue();
			if (this.zrecord !== " ") {

				var that = this;
				var oModel = that.getOwnerComponent().getModel();

				var sPath = "/getVehicleDetailsSet(empId='" + this.zrecord + "'," + "truckId='" + this.tuckid + "')";

				oModel.read(sPath, {
					success: function (oData, response) {
						debugger;
						var oModel6 = new sap.ui.model.json.JSONModel(oData);
						if (oModel6.eMsg !== " ") {
							var osf3 = that.getView().byId("mainForm1");
							osf3.setModel(oModel6);
							that.getView().byId("ID").setEditable(false);
							that.getView().byId("idTruckId").setEditable(false);
						} else {
							sap.m.MessageToast.show("No Data retreived");
						}
					},
					error: function () {

						sap.m.MessageToast.show("No Data retreived");
					}
				});

			}
		},
		onSaveNotif: function () {

			debugger;
			var empId = this.getView().byId("ID").getValue();
			var truckId = this.getView().byId("idTruckId").getValue();

			var eName = this.getView().byId("idName").getText();
			// var truckId = this.getView().byId("idTruckId").getText();
			var truckDescr = this.getView().byId("idDescription").getText();
			var category = this.getView().byId("idOwner").getText;
			var eqtyp = this.getView().byId("idcat").getText();
			var plateNumber = this.getView().byId("idPlateEn").getText();
			var plateNumberAr = this.getView().byId("idPlateAr").getText();
			var location = this.getView().byId("idLocation").getText();
			var salesoffice = this.getView().byId("idSalesOffice").getText();
			var company = this.getView().byId("idCompany").getText();
			var costcenter = this.getView().byId("idCostCenter").getText();
			var ccdescription = this.getView().byId("idCostCenterDescr").getText();
			var chasis = this.getView().byId("idChasis").getText();
			var assignment = this.getView().byId("idAssignment").getText();
			var issueType = this.getView().byId("CB").getSelectedKey();
			var issueSubType = this.getView().byId("CB_1").getSelectedKey();
			var driverhealth = this.getView().byId("CB1").getSelectedKey();
			var goodsstatus = this.getView().byId("CB2").getSelectedKey();
			var issuedate = this.getView().byId("DP2").getValue();
			var issuetime = this.getView().byId("TP2").getValue();

			if (empId !== "" && truckId !== "" && issueType !== "" && issueSubType !== "") {

				var that = this;

				var oModel = that.getOwnerComponent().getModel();

				var Entry = {
					empId: empId,
					eName: eName,
					truckId: truckId,
					truckDescr: truckDescr,
					category: category,
					eqtyp: eqtyp,
					plateNumber: plateNumber,
					plateNumberAr: plateNumberAr,
					location: location,
					salesoffice: salesoffice,
					company: company,
					//	Requestduplicate: "",
					//	Todate: this.date(endDate),
					costcenter: costcenter,
					ccdescription: ccdescription,
					chasis: chasis,
					//	Requesterror: "",
					assignment: assignment,
					issueType: issueType,
					issueSubType: issueSubType,
					issuedate: issuedate,
					issuetime: issuetime,
					driverhealth: driverhealth,
					goodstatus: goodsstatus

				};

				if (Entry !== " ") { //submit to SAP

					oModel.create("/notificationSubmitSet",
						Entry, {
							success: function (data) {

								if (data.eMsg === "") {
									msg = "Claim ID" + ":" + " " + data.vor_id + " " + "is submitted";
									vorId = data.vor_id;
								} else {
									msg = data.eMsg;
								}
								sap.m.MessageBox.alert(
									msg, {
										//			styleClass: bCompact ? "sapUiSizeCompact" : ""
										onClose: function (oAction) {
											//	window.print();
											// window.location.reload();
										}
									}

								);
							},
							error: function (data) {
								debugger;
								sap.m.MessageBox.alert(
									"Error in submitting Claim !", {
										//			styleClass: bCompact ? "sapUiSizeCompact" : ""
										onClose: function (oAction) {
											//	window.print();
											// window.location.reload();
										}
									}

								);
							}
						});

				}
			}
		},

		// onSave: function () {

		// 	debugger;
		// 	var empId = this.getView().byId("ID").getValue();

		// 	var eName = this.getView().byId("idName").getText();
		// 	var truckId = this.getView().byId("idTruckId").getText();
		// 	var truckDescr = this.getView().byId("idDescription").getText();
		// 	var category = this.getView().byId("idOwner").getText();
		// 	var plateNumber = this.getView().byId("idPlateEn").getText();
		// 	var plateNumberAr = this.getView().byId("idPlateAr").getText();
		// 	var location = this.getView().byId("idLocation").getText();
		// 	var salesoffice = this.getView().byId("idSalesOffice").getText();
		// 	var company = this.getView().byId("idCompany").getText();
		// 	var costcenter = this.getView().byId("idCostCenter").getText();
		// 	var ccdescription = this.getView().byId("idCostCenterDescr").getText();
		// 	var chasis = this.getView().byId("idChasis").getText();
		// 	var assignment = this.getView().byId("idAssignment").getText();
		// 	var issueType = this.getView().byId("CB").getSelectedKey();

		// 	if (empId !== "" && truckId !== "" && issueType !== "") {

		// 		var that = this;

		// 		var oModel = that.getOwnerComponent().getModel();

		// 		var Entry = {
		// 			empId: empId,
		// 			eName: eName,
		// 			truckId: truckId,
		// 			truckDescr: truckDescr,
		// 			category: category,
		// 			plateNumber: plateNumber,
		// 			plateNumberAr: plateNumberAr,
		// 			location: location,
		// 			salesoffice: salesoffice,
		// 			company: company,
		// 			//	Requestduplicate: "",
		// 			//	Todate: this.date(endDate),
		// 			costcenter: costcenter,
		// 			ccdescription: ccdescription,
		// 			chasis: chasis,
		// 			//	Requesterror: "",
		// 			assignment: assignment,
		// 			issueType: issueType,
		// 			vor_id: vorId

		// 		};

		// 		if (Entry !== " ") { //submit to SAP

		// 			oModel.create("/SubmitEventSet",
		// 				Entry, {
		// 					success: function (data) {
		// 						debugger;

		// 						if (data.eMsg === "") {
		// 							var msg = "Workflow Has been submitted";

		// 						} else {
		// 							msg = data.eMsg;
		// 						}
		// 						sap.m.MessageBox.alert(
		// 							msg, {
		// 								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
		// 								onClose: function (oAction) {
		// 									window.print();
		// 									window.location.reload();
		// 								}
		// 							}

		// 						);
		// 					},
		// 					error: function (data) {
		// 						debugger;
		// 						sap.m.MessageBox.alert(
		// 							"Error in submitting Request !", {
		// 								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
		// 								onClose: function (oAction) {
		// 									//	window.print();
		// 									// window.location.reload();
		// 								}
		// 							}

		// 						);
		// 					}
		// 				});

		// 		}
		// 	}
		// },

		onChange: function (oEvent) {
			var a = oEvent.getParameter("selectedItem").getKey();
			if (a == 2) {
				this.getView().byId('Driver').setVisible(true);
				this.getView().byId('CB1').setVisible(true);
				this.getView().byId('Goods').setVisible(true);
				this.getView().byId('CB2').setVisible(true);

			} else {
				this.getView().byId('Driver').setVisible(false);
				this.getView().byId('CB1').setVisible(false);
				this.getView().byId('Goods').setVisible(false);
				this.getView().byId('CB2').setVisible(false);
			}
			var that = this;
			var filter = [];
			var oModel = this.getOwnerComponent().getModel();
			var b = Number(a);
			var myFilter = new sap.ui.model.Filter("Ztype", sap.ui.model.FilterOperator.EQ, b);
			filter.push(myFilter);
			var sPath1 = "/vorSubIssueSet";
			oModel.read(sPath1, {
				filters: filter,

				success: function (oData3, response1) {
					// var oTableJSON = new sap.ui.model.json.JSONModel();
					// var Data = {
					// 	Table: oData3.results,
					// };
					// oTableJSON.setData(Data);
var oModel2 = new sap.ui.model.json.JSONModel();
oModel2.setData(oData3.results);
					 that.getView().byId("CB_1").setModel(oModel2,"namedmodel");
				},

				error: function () {
					// that.getView().getModel("localModel").setProperty("/SumitRequestVisible", false);
					// sap.m.MessageToast.show("No Data retreived");
				}
			});
		}
	});
});