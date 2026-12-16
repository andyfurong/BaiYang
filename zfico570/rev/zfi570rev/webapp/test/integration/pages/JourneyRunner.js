sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zfi570rev/test/integration/pages/PostLogList.gen",
	"zfi570rev/test/integration/pages/PostLogObjectPage.gen"
], function (JourneyRunner, PostLogListGenerated, PostLogObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zfi570rev') + '/test/flp.html#app-preview',
        pages: {
			onThePostLogListGenerated: PostLogListGenerated,
			onThePostLogObjectPageGenerated: PostLogObjectPageGenerated
        },
        async: true
    });

    return runner;
});

