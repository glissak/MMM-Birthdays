/* Magic Mirror
 * Module: MMM-Birthdays
 * Version: 0.1b
 *
 * By Gal Lissak
 * MIT Licensed.
 */


Module.register("MMM-Birthdays", {
	// Default module config.
	defaults: {
		header: "ארועים / ימי הולדת",
		color: "white",
		symbol: "calendar-check-o",
		title: "(ללא שם)",
		daysPeriod: 3
	},

	// Define required scripts.
	getScripts: function () {
		return ["HebDate2.js", "moment.js", "moment-timezone.js"];
	},

	// Define start sequence.
	start: function () {
		Log.info("Starting module: " + this.name);

		var self = this;
		this.day = this.now().format("YYYY-MM-DD");

		// The list changes once a day: look at the clock every minute, redraw only when the date changes
		setInterval(function () {
			var day = self.now().format("YYYY-MM-DD");
			if (day === self.day)
				return;

			self.day = day;
			self.updateDom();
		}, 60 * 1000);
	},

	now: function () {
		var now = moment();
		if (this.config.timezone) {
			now.tz(this.config.timezone);
		}
		return now;
	},

	getDom: function () {
		var self = this;
		var wrapper = document.createElement("div");
		var now = this.now();
		var todayHebDate = new HebDate2({ CivDate: new Date(now.year(), now.month(), now.date()) });

		// The events that fall within their daysPeriod, nearest first
		var events = this.config.eventes.map(
			function (ev) {
				var eventHebDate = new HebDate2({ HebYear: ev.hebDate.year, HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
				var nextEventHebDate = new HebDate2({ HebYear: todayHebDate.getYear(), HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
				var daysDiff = eventHebDate.DayDiff(nextEventHebDate, todayHebDate);

				if (daysDiff < 0) {
					nextEventHebDate = new HebDate2({ HebYear: todayHebDate.getYear() + 1, HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
					daysDiff = eventHebDate.DayDiff(nextEventHebDate, todayHebDate);
				}

				if ((ev.daysPeriod || self.config.daysPeriod) < daysDiff)
					return null;

				return {
					ev: ev,
					eventHebDate: eventHebDate,
					daysDiff: daysDiff,
					yearsDiff: nextEventHebDate.getYear() - eventHebDate.getYear()
				};
			}
		)
		.filter(function (event) { return event !== null; })
		.sort(function (a, b) { return a.daysDiff - b.daysDiff; });

		if (events.length == 0)
			return wrapper;

		wrapper.style.fontSize = "18px";
		wrapper.style.lineHeight = "20px";
		wrapper.style.direction = "rtl";

		var HTML = '<header class="module-header" style="text-align:right;">' + this.config.header + '</header>';
		HTML += '<table class="small calendar">';

		HTML += events.map(
			function (event) {
				var daysDiffLabel = "בעוד " + event.daysDiff + " ימים";
				if (event.daysDiff == 0)
					daysDiffLabel = "היום"
				else if (event.daysDiff == 1)
					daysDiffLabel = "מחר"
				else if (event.daysDiff == 2)
					daysDiffLabel = "מחרתיים"

				return '<tr class="normal" style="color: ' +
					(event.ev.color || self.config.color) +
					';">' +
					'<td class="symbol align-right"><span class="fa fa-fw fa-' +
					(event.ev.symbol || self.config.symbol) +
					'"></span></td>' +
					'<td class="title" style="font-weight:normal;">' +
					(event.ev.title || self.config.title) +
					" (" +
					event.yearsDiff +
					") " +
					event.eventHebDate.toString("HE", 3) +
					'</td><td class="time light">' +
					daysDiffLabel +
					'</td></tr>';
			}
		).join("");

		wrapper.innerHTML = HTML + "</table>";

		return wrapper;
	}
})
