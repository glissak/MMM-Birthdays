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
		calendar: "heb",
		title: "(ללא שם)",
		daysPeriod: 3,
		updateInterval: 60 * 60 * 1000, // every 1 hour
		counter: 1
	},

	// Define required scripts.
	getScrips: function () {
		return ["HebDate2.js", "moment.js", "moment-timezone.js"];
	},

	// Define styles.
	getStyles: function () {
		return ["MMM-HebDate.css", "HebDate2.js"];
	},

	// Define start sequence.
	start: function () {
		Log.info("Starting module: " + this.name);
		this.scheduleUpdate(this.config.initialLoadDelay);
		this.loaded = false;
	},

	getDom: function () {
		var wrapper = document.createElement("div");

		if (!this.loaded) {
			wrapper.innerHTML = this.translate("LOADING");
			wrapper.className = "dimmed light";
			wrapper.style = "direction:rtl; text-align:center; background-color:black";
		}

		wrapper.style.fontSize = "18px";
		wrapper.style.lineHeight = "20px";
		wrapper.style.direction = "rtl";


		var now = moment();
		if (this.config.timezone) {
			now.tz(this.config.timezone);
		}

		var todayHebDate = new HebDate2({ CivDate: new Date(now.year(), now.month(), now.date()) });

		var HTML = ""
		HTML += '<header class="module-header" style="text-align:right;">' + (this.config.header || this.defaults.header) + '</header>';
		HTML += '<table class="small calendar">';

		var arrEventes = this.config.eventes.map(function (ev) { return ev });
		for (var i=0; i<arrEventes.length; i++)
			arrEventes[i].daysPeriod = arrEventes[i].daysPeriod || this.defaults.daysPeriod;

		arrEventes = this.config.eventes.map(
			function (ev) {
				var eventHebDate = new HebDate2({ HebYear: ev.hebDate.year, HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
				var nextEventHebDate = new HebDate2({ HebYear: todayHebDate.getYear(), HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
				var daysDiff = eventHebDate.DayDiff(nextEventHebDate, todayHebDate);

				if (daysDiff < 0) {
					nextEventHebDate = new HebDate2({ HebYear: todayHebDate.getYear() + 1, HebMonth: ev.hebDate.month, HebDay: ev.hebDate.day });
					daysDiff = eventHebDate.DayDiff(nextEventHebDate, todayHebDate);
				}

				if (ev.daysPeriod < daysDiff)
					return;

				ev.eventHebDate = eventHebDate;
				ev.nextEventHebDate = nextEventHebDate;
				ev.daysDiff = daysDiff;
				ev.yearsDiff = ev.nextEventHebDate.getYear() - eventHebDate.getYear();

				return ev;
			}
		)
		.filter(function (ev) { return ev != undefined; } )
		.sort(function (a, b) { return a.daysDiff - b.daysDiff; });

		HTML += arrEventes.map(
			function (ev) {
				var daysDiffLabel = "בעוד " + ev.daysDiff + " ימים";
				if (ev.daysDiff == 0)
					daysDiffLabel = "היום"
				else if (ev.daysDiff == 1)
					daysDiffLabel = "מחר"
				else if (ev.daysDiff == 2)
					daysDiffLabel = "מחרתיים"


				return '<tr class="normal" style="color: ' +
					(ev.color || defaults.color) +
					';">' +
					'<td class="symbol align-right"><span class="fa fa-fw fa-' +
					(ev.symbol || defaults.symbol) +
					'"></span></td>' +
					'<td class="title" style="font-weight:normal;">' +
					(ev.title || defaults.title) +
					" (" + 
					ev.yearsDiff +
					") " +
					ev.eventHebDate.toString("HE", 3) +
					'</td><td class="time light">' +
					daysDiffLabel +
					'</td></tr>';
			}
		).join("");

		if (arrEventes.length == 0) {
			this.scheduleUpdate(this.config.updateInterval || this.defaults.updateInterval);
			return document.createElement("div");
		}
			
		wrapper.innerHTML = HTML + "</table>";

		this.scheduleUpdate(this.config.updateInterval || this.defaults.updateInterval);

		this.loaded = true;

		return wrapper;
	},

	handlerTimeout: null,

	scheduleUpdate: function (delay) {

		var self = this;

		clearTimeout(this.handlerTimeout);

		this.handlerTimeout = setTimeout(function () {
			self.updateDom();
		}, delay);
	}
})