/* Run in the console on an idle custom-star-maps.html page. No chart is submitted. */
(async function () {
	const feedback = $('#ccDgInfoFDB') ;
	const ready = $('#ccDgInfoRDY') ;

	function once(dialog, event) {
		return new Promise(function (resolve, reject) {
			const timeout = setTimeout(() => reject(new Error('Timed out waiting for '+event)), 3000) ;
			dialog.one(event+'.bs.modal', function () {
				clearTimeout(timeout) ;
				resolve() ;
			}) ;
		}) ;
	}

	for (const phase of ['hidden', 'show', 'shown', 'hide']) {
		if (phase === 'show') {
			feedback.modal('show') ;
		} else if (phase === 'shown' || phase === 'hide') {
			const shown = once(feedback, 'shown') ;
			feedback.modal('show') ;
			await shown ;
			if (phase === 'hide') feedback.modal('hide') ;
		}
		const opened = once(ready, 'shown') ;
		showReadyDialog() ;
		await opened ;
		if (feedback.is(':visible') || $('.modal-backdrop').length !== 1) {
			throw new Error('Overlapping dialogs during '+phase) ;
		}
		const closed = once(ready, 'hidden') ;
		ready.modal('hide') ;
		await closed ;
		if ($('.modal-backdrop').length !== 0 || $('body').hasClass('modal-open')) {
			throw new Error('Leftover modal after '+phase) ;
		}
	}
	console.log('Feedback and ready dialog checks passed') ;
})() ;
