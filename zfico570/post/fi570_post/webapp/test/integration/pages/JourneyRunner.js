sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"fi570post/test/integration/pages/BillItemList.gen",
	"fi570post/test/integration/pages/BillItemObjectPage.gen"
], function (JourneyRunner, BillItemListGenerated, BillItemObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('fi570post') + '/test/flp.html#app-preview',
        pages: {
			onTheBillItemListGenerated: BillItemListGenerated,
			onTheBillItemObjectPageGenerated: BillItemObjectPageGenerated
        },
        async: true
    });

    return runner;
});

