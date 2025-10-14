/*global QUnit*/

sap.ui.define([
	"vor/zfleet/controller/VOR.controller"
], function (Controller) {
	"use strict";

	QUnit.module("VOR Controller");

	QUnit.test("I should test the VOR controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});