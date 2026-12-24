sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zsd020/test/integration/pages/BPCredit_LogList.gen",
	"zsd020/test/integration/pages/BPCredit_LogObjectPage.gen"
], function (JourneyRunner, BPCredit_LogListGenerated, BPCredit_LogObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zsd020') + '/test/flp.html#app-preview',
        pages: {
			onTheBPCredit_LogListGenerated: BPCredit_LogListGenerated,
			onTheBPCredit_LogObjectPageGenerated: BPCredit_LogObjectPageGenerated
        },
        async: true
    });

    return runner;
});

