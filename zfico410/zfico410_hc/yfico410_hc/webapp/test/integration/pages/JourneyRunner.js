sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"yfico410hc/test/integration/pages/BillItem_HcList.gen",
	"yfico410hc/test/integration/pages/BillItem_HcObjectPage.gen"
], function (JourneyRunner, BillItem_HcListGenerated, BillItem_HcObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('yfico410hc') + '/test/flp.html#app-preview',
        pages: {
			onTheBillItem_HcListGenerated: BillItem_HcListGenerated,
			onTheBillItem_HcObjectPageGenerated: BillItem_HcObjectPageGenerated
        },
        async: true
    });

    return runner;
});

