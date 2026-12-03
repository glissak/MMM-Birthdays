var Locations = {
	BeerSheva:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:31,		LatitudeMinute:15,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:47,		TimeZone:2,		ShabatTime:(30.0/60.0)	},
	Eilat:			{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:29,		LatitudeMinute:33,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:56,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Haifa:			{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:49,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:59,		TimeZone:2,		ShabatTime:(30.0/60.0)	},
	Hebron:			{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:31,		LatitudeMinute:36,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:53,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Jericho:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:31,		LatitudeMinute:52,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:27,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Jerusalem:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:31,		LatitudeMinute:46,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:14,		TimeZone:2,		ShabatTime:(40.0/60.0)	},
	KarneiShomron:	{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:10,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:6,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Netanya:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:20,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:51,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	PetachTikva:	{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:5,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:46,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Zephath:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:33,		LatitudeMinute:0,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:30,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Shchem:			{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:12,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:18,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	TelAviv:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:5,		HorizontalPos:'E',		LongitudeDegree:34,		LongitudeMinute:46,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Tiberias:		{ IsIsrael:true,	VerticalPos:'N',	LatitudeDegree:32,		LatitudeMinute:48,		HorizontalPos:'E',		LongitudeDegree:35,		LongitudeMinute:30,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Antwerpen:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:51,		LatitudeMinute:13,		HorizontalPos:'E',		LongitudeDegree:4,		LongitudeMinute:25,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	Atlanta:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:33,		LatitudeMinute:44,		HorizontalPos:'W',		LongitudeDegree:84,		LongitudeMinute:23,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Baltimore:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:51,		LatitudeMinute:51,		HorizontalPos:'E',		LongitudeDegree:4,		LongitudeMinute:21,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	Berlin:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:52,		LatitudeMinute:31,		HorizontalPos:'E',		LongitudeDegree:13,		LongitudeMinute:24,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Boston:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:42,		LatitudeMinute:21,		HorizontalPos:'W',		LongitudeDegree:71,		LongitudeMinute:3,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Brussels:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:51,		LatitudeMinute:51,		HorizontalPos:'E',		LongitudeDegree:4,		LongitudeMinute:21,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	Cairo:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:30,		LatitudeMinute:0,		HorizontalPos:'E',		LongitudeDegree:31,		LongitudeMinute:17,		TimeZone:2,		ShabatTime:(22.0/60.0)	},
	Chicago:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:41,		LatitudeMinute:52,		HorizontalPos:'W',		LongitudeDegree:87,		LongitudeMinute:38,		TimeZone:-6,	ShabatTime:(22.0/60.0)	},
	Copenhagen:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:55,		LatitudeMinute:43,		HorizontalPos:'E',		LongitudeDegree:12,		LongitudeMinute:27,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	Denver:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:39,		LatitudeMinute:44,		HorizontalPos:'W',		LongitudeDegree:104,	LongitudeMinute:59,		TimeZone:-7,	ShabatTime:(22.0/60.0)	},
	HongKong:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:22,		LatitudeMinute:10,		HorizontalPos:'E',		LongitudeDegree:114,	LongitudeMinute:18,		TimeZone:8,		ShabatTime:(22.0/60.0)	},
	London:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:51,		LatitudeMinute:30,		HorizontalPos:'E',		LongitudeDegree:0,		LongitudeMinute:7,		TimeZone:0,		ShabatTime:(22.0/60.0)	},
	LosAngeles:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:34,		LatitudeMinute:3,		HorizontalPos:'W',		LongitudeDegree:118,	LongitudeMinute:14,		TimeZone:-8,	ShabatTime:(22.0/60.0)	},
	Melbourne:		{ IsIsrael:false,	VerticalPos:'S',	LatitudeDegree:37,		LatitudeMinute:52,		HorizontalPos:'E',		LongitudeDegree:145,	LongitudeMinute:8,		TimeZone:10,	ShabatTime:(22.0/60.0)	},
	Montreal:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:45,		LatitudeMinute:31,		HorizontalPos:'W',		LongitudeDegree:73,		LongitudeMinute:33,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Moscow:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:55,		LatitudeMinute:45,		HorizontalPos:'E',		LongitudeDegree:37,		LongitudeMinute:37,		TimeZone:3,		ShabatTime:(22.0/60.0)	},
	NewYorkCity:	{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:40,		LatitudeMinute:45,		HorizontalPos:'W',		LongitudeDegree:74,		LongitudeMinute:0,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Philadelphia:	{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:39,		LatitudeMinute:57,		HorizontalPos:'W',		LongitudeDegree:75,		LongitudeMinute:9,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Pittsburgh:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:40,		LatitudeMinute:26,		HorizontalPos:'W',		LongitudeDegree:80,		LongitudeMinute:0,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Rome:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:41,		LatitudeMinute:52,		HorizontalPos:'E',		LongitudeDegree:12,		LongitudeMinute:37,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	Sydney:			{ IsIsrael:false,	VerticalPos:'S',	LatitudeDegree:33,		LatitudeMinute:52,		HorizontalPos:'E',		LongitudeDegree:151,	LongitudeMinute:12,		TimeZone:10,	ShabatTime:(22.0/60.0)	},
	SanFrancisco:	{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:37,		LatitudeMinute:47,		HorizontalPos:'W',		LongitudeDegree:122,	LongitudeMinute:25,		TimeZone:-8,	ShabatTime:(22.0/60.0)	},
	Toronto:		{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:43,		LatitudeMinute:39,		HorizontalPos:'W',		LongitudeDegree:79,		LongitudeMinute:23,		TimeZone:-5,	ShabatTime:(22.0/60.0)	},
	Tokyo:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:35,		LatitudeMinute:41,		HorizontalPos:'E',		LongitudeDegree:139,	LongitudeMinute:44,		TimeZone:9,		ShabatTime:(22.0/60.0)	},
	Warsaw:			{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:52,		LatitudeMinute:15,		HorizontalPos:'E',		LongitudeDegree:21,		LongitudeMinute:5,		TimeZone:1,		ShabatTime:(22.0/60.0)	},
	WashingtonDC:	{ IsIsrael:false,	VerticalPos:'N',	LatitudeDegree:38,		LatitudeMinute:54,		HorizontalPos:'W',		LongitudeDegree:77,		LongitudeMinute:1,		TimeZone:-5,	ShabatTime:(22.0/60.0)	}
}


var HebMonth = { Tishrei: 1, Heshvan: 2, Kislev: 3, Teveth: 4, Shevat: 5, Adar_I: 6, Adar_II: 7, Adar: 7, Nissan: 8, Iyyar: 9, Sivan: 10, Tammuz: 11, Av: 12, Elul: 13 };
/*
	MONTH_HEB: [9, 10, 11, 12, 13, 14, 1, 2, 3, 4, 5, 6, 7, 8],
	MAHZOR_KATAN: [true, false, false, true, false, false, true, false, true, false, false, true, false, false, true, false, false, true, false],
	MONTH_NAME_HEB: ["תשרי", "מר-חשון", "כסלו", "טבת", "שבט", "אדר", "אדר-ראשון", "אדר-שני", "ניסן", "אייר", "סיון", "תמוז", "מנחם-אב", "אלול"],
	DAY_HEB: ["", "א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ז'", "ח'", "ט'", "י'", "י\"א", "י\"ב", "י\"ג", "י\"ד", "ט\"ו", "ט\"ז", "י\"ז", "י\"ח", "י\"ט", "כ'", "כ\"א", "כ\"ב", "כ\"ג", "כ\"ד", "כ\"ה", "כ\"ו", "כ\"ז", "כ\"ח", "כ\"ט", "ל'"]
*/


function HebDate2(params) {
	var _MONTH_NAME_HEB = ["תשרי", "מר-חשון", "כסלו", "טבת", "שבט", "אדר", "אדר-ראשון", "אדר-שני", "ניסן", "אייר", "סיון", "תמוז", "מנחם-אב", "אלול"];

	var _Location;
	var _SummerTime;
	var _CivDate;
	var _hDay;
	var _hMonth;
	var _hYear;


	this._CivDate = (params && params.CivDate) || new Date();
	this._Location = (params && params.location) || Locations.TelAviv;
	this._SummerTime = (params && params.SummerTime) || false;

	if (params && params.CivDate) {
		this._CivDate = params.CivDate;

		var RV = HebDate2.GregToHeb(this._CivDate); //this._CivDate.getFullYear(), this._CivDate.getMonth(), this._CivDate.getDate());
		this._hDay = RV[0];
		this._hMonth = RV[1];
		this._hYear = RV[2];
	}
	else if ((params && params.HebDay) && ((params && params.HebMonth) != undefined) && (params && params.HebYear)) {
		this._hDay = params.HebDay;
		this._hMonth = params.HebMonth;
		this._hYear = params.HebYear;

		this._CivDate = HebDate2.HebToGreg(this._hYear, this._hMonth, this._hDay);
	}
	else {
		this._CivDate = new Date();

		var RV = HebDate2.GregToHeb(this._CivDate); //this._CivDate.getFullYear(), this._CivDate.getMonth(), this._CivDate.getDate ());
		this._hDay = RV[0];
		this._hMonth = RV[1];
		this._hYear = RV[2];
	}
}
	// CONSTS
	HebDate2.DateAddDays = function(date, days) {
		var d = new Date(date.getTime());
		d.setDate(d.getDate() + days);
		return d;
	},
	HebDate2.prototype.DayDiff = function(DateA, DateB) {
		try {
			return Math.floor((DateA.getCivDate() - DateB.getCivDate()) / (1000 * 60 * 60 * 24));
		}
		catch (e) {
			return 0;
		}
	},
	HebDate2.Gimatria = function(number) {
		var achadot = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"];
		var asarot = ["י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ"];
		var meot = ["ק", "ר", "ש", "ת", "תק", "תר", "תש", "תת", "תתק"];
		var alafim = ["א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ז'", "ח'", "ט'"];

		var o = "";

		for (var i = alafim.length; i > 0; i--)
			if (number >= (i * 1000)) {
				number -= (i * 1000);
				o += alafim[i - 1];
			}

		for (var i = meot.length; i > 0; i--)
			if (number >= (i * 100)) {
				number -= (i * 100);
				o += meot[i - 1];
			}

		for (var i = asarot.length; i > 0; i--) {
			if (number == 15) return o + "ט\"ו";
			if (number == 16) return o + "ט\"ז";

			if (number >= (i * 10)) {
				number -= (i * 10);
				o += asarot[i - 1];
			}
		}

		for (var i = achadot.length; i > 0; i--)
			if (number >= (i)) {
				number -= (i);
				o += achadot[i - 1];
			}

		if (o.length == 1)
			return o + "'";

		return o.substring(0, o.length - 1) + "\"" + o.substring(o.length - 1);
	},
	HebDate2.MonSinceFirstMolad = function(nYearH) {
		var nMonSinceFirstMolad
		nYearH--
		nMonSinceFirstMolad = Math.floor(nYearH / 19) * 235
		nYearH = nYearH % 19
		nMonSinceFirstMolad += 12 * nYearH

		if (nYearH >= 17) {
			nMonSinceFirstMolad += 6
		} else if (nYearH >= 14) {
			nMonSinceFirstMolad += 5
		} else if (nYearH >= 11) {
			nMonSinceFirstMolad += 4
		} else if (nYearH >= 8) {
			nMonSinceFirstMolad += 3
		} else if (nYearH >= 6) {
			nMonSinceFirstMolad += 2
		} else if (nYearH >= 3) {
			nMonSinceFirstMolad += 1
		}
		return nMonSinceFirstMolad
	},
	HebDate2.IsLeapYear = function(nYearH) {
		var nYearInCycle

		// Find out which year we are within the cycle.  The 19th year of
		// the cycle will return 0
		nYearInCycle = nYearH % 19
		return (nYearInCycle == 3 ||
			nYearInCycle == 6 ||
			nYearInCycle == 8 ||
			nYearInCycle == 11 ||
			nYearInCycle == 14 ||
			nYearInCycle == 17 ||
			nYearInCycle == 0)
	},
	HebDate2.Tishrei1 = function(nYearH) {
		var nMonthsSinceFirstMolad
		var nChalakim
		var nHours
		var nDays
		var nDayOfWeek
		var dTishrei1

		nMonthsSinceFirstMolad = this.MonSinceFirstMolad(nYearH)
		nChalakim = 793 * nMonthsSinceFirstMolad
		nChalakim += 204

		nHours = Math.floor(nChalakim / 1080)
		nChalakim = nChalakim % 1080

		nHours += nMonthsSinceFirstMolad * 12
		nHours += 5

		nDays = Math.floor(nHours / 24)
		nHours = nHours % 24

		nDays += 29 * nMonthsSinceFirstMolad
		nDays += 2

		nDayOfWeek = nDays % 7

		if (!this.IsLeapYear(nYearH) && nDayOfWeek == 3 && (nHours * 1080) + nChalakim >= (9 * 1080) + 204) {
			nDayOfWeek = 5
			nDays += 2
		}
		else if (this.IsLeapYear(nYearH - 1) && nDayOfWeek == 2 && (nHours * 1080) + nChalakim >= (15 * 1080) + 589) {
			nDayOfWeek = 3
			nDays += 1
		}
		else {
			if (nHours >= 18) {
				nDayOfWeek += 1
				nDayOfWeek = nDayOfWeek % 7
				nDays += 1
			}
			if (nDayOfWeek == 1 || nDayOfWeek == 4 || nDayOfWeek == 6) {
				nDayOfWeek += 1
				nDayOfWeek = nDayOfWeek % 7
				nDays += 1
			}
		}

		nDays -= 2067025
		dTishrei1 = new Date(1900, 0, 1) // 2067025 days after creation
		dTishrei1.setDate(dTishrei1.getDate() + nDays)

		return dTishrei1
	},
	HebDate2.LengthOfYear = function(nYearH) {
		var dThisTishrei1
		var dNextTishrei1
		var diff

		dThisTishrei1 = this.Tishrei1(nYearH)
		dNextTishrei1 = this.Tishrei1(nYearH + 1)
		diff = (dNextTishrei1 - dThisTishrei1) / (1000 * 60 * 60 * 24)
		return Math.round(diff)
	},
	HebDate2.HebToGreg = function(nYearH, nMonthH, nDateH) {
		var nLengthOfYear
		var bLeap
		var dGreg
		var nMonth
		var nMonthLen
		var bHaser
		var bShalem

		bLeap = this.IsLeapYear(nYearH)
		nLengthOfYear = this.LengthOfYear(nYearH)

		bHaser = (nLengthOfYear == 353 || nLengthOfYear == 383)
		bShalem = (nLengthOfYear == 355 || nLengthOfYear == 385)

		// get the date for Tishrei 1
		dGreg = this.Tishrei1(nYearH)

		// Now count up days within the year
		for (nMonth = 1; nMonth <= nMonthH - 1; nMonth++) {
			if (nMonth == 1 || nMonth == 5 || nMonth == 8 || nMonth == 10 || nMonth == 12) {
				nMonthLen = 30
			}
			else if (nMonth == 4 || nMonth == 7 || nMonth == 9 || nMonth == 11 || nMonth == 13) {
				nMonthLen = 29
			}
			else if (nMonth == 6) {
				nMonthLen = (bLeap ? 30 : 0)
			}
			else if (nMonth == 2) {
				nMonthLen = (bShalem ? 30 : 29)
			}
			else if (nMonth == 3) {
				nMonthLen = (bHaser ? 29 : 30)
			}
			dGreg.setDate(dGreg.getDate() + nMonthLen)
		}
		dGreg.setDate(dGreg.getDate() + nDateH - 1)
		return dGreg
	},
	HebDate2.GregToHeb = function(dGreg) {
		dGreg.setHours(0, 0, 0, 0);

		var nYearH
		var nMonthH
		var nDateH
		var nOneMolad
		var nAvrgYear
		var nDays
		var dTishrei1
		var nLengthOfYear
		var bLeap
		var bHaser
		var bShalem
		var nMonthLen
		var bWhile
		var d1900 = new Date(1900, 0, 1)


		nOneMolad = 29 + (12 / 24) + (793 / (1080 * 24))
		nAvrgYear = nOneMolad * (235 / 19)
		nDays = Math.round((dGreg - d1900) / (24 * 60 * 60 * 1000))
		nDays += 2067025 // 2067025 days after creation
		nYearH = Math.floor(nDays / nAvrgYear) + 1
		dTishrei1 = this.Tishrei1(nYearH)

		if (HebDate2.SameDate(dTishrei1, dGreg)) {
			nMonthH = 1
			nDateH = 1
		}
		else {
			if (dTishrei1 < dGreg) {
				while (this.Tishrei1(nYearH + 1) <= dGreg) {
					nYearH += 1
				}
			}
			else {
				nYearH -= 1
				while (this.Tishrei1(nYearH) > dGreg) {
					nYearH -= 1
				}
			}

			nDays = (dGreg - this.Tishrei1(nYearH)) / (24 * 60 * 60 * 1000)
			nDays = Math.round(nDays)

			nLengthOfYear = this.LengthOfYear(nYearH)
			bHaser = nLengthOfYear == 353 || nLengthOfYear == 383
			bShalem = nLengthOfYear == 355 || nLengthOfYear == 385
			bLeap = this.IsLeapYear(nYearH)

			// Add nDays to Tishrei 1.
			nMonthH = 1
			do {
				switch (nMonthH) {
					case 1:
					case 5:
					case 6:
					case 8:
					case 10:
					case 12:
						nMonthLen = 30
						break
					case 4:
					case 7:
					case 9:
					case 11:
					case 13:
						nMonthLen = 29
						break
					case 6: // Adar A  (6) will be skipped on non-leap years
						nMonthLen = 30
						break
					case 2: // Cheshvan, see note above
						nMonthLen = (bShalem ? 30 : 29)
						break
					case 3: // Kislev, see note above
						nMonthLen = (bHaser ? 29 : 30)
						break
				}

				if (nDays >= nMonthLen) {
					bWhile = true
					if (bLeap || nMonthH != 5) {
						nMonthH++
					}
					else {
						nMonthH += 2
					}
					nDays -= nMonthLen
				}
				else {
					bWhile = false
				}
			} while (bWhile)

			nDateH = nDays + 1
		}
		return [nDateH, nMonthH, nYearH]
		//				return nMonthH + "/" + nDateH + "/" + nYearH
	},
	HebDate2.SameDate = function(d1, d2) {
		return (
			d1.getFullYear() == d2.getFullYear() &&
			d1.getMonth() == d2.getMonth() &&
			d1.getDate() == d2.getDate()
		)
	},
	HebDate2.FormatDateH = function(cDate) {
		var cFormatDate

		var MONTH_NAME_EN = ["", "Tishrei", "Cheshvan", "Kislev", "Teves", "Shevat", "Adar I", "Adar", "Nissan", "Iyar", "Sivan", "Tamuz", "Av", "Elul", "Adar II"]

		var MonthName = MONTH_NAME_EN[Number(cDate[1])];
		if (HebDate2.IsLeapYear(Number(cDate[2]))) MonthName = MONTH_NAME_EN[14];

		cFormatDate = cDate[0] + " " + cFormatDate + ", " + cDate[2]
		return cFormatDate
	},
	HebDate2.FormatDateG = function(dDate) {
		var sDate
		switch (dDate.getDay()) {
			case 0:
				sDate = "Sun "
				break
			case 1:
				sDate = "Mon "
				break
			case 2:
				sDate = "Tue "
				break
			case 3:
				sDate = "Wed "
				break
			case 4:
				sDate = "Thu "
				break
			case 5:
				sDate = "Fri "
				break
			case 6:
				sDate = "Sat "
				break
		}
		sDate += dDate.getDate() + "/"
		sDate += (dDate.getMonth() + 1) + "/"
		sDate += dDate.getFullYear()
		return sDate
	}
	HebDate2.hebrew_days_in_month = function(month, year) {
		if (month == HebMonth.Tishrei || month == HebMonth.Shevat || month == HebMonth.Adar_I || month == HebMonth.Nissan || month == HebMonth.Sivan || month == HebMonth.Av)
			return 30;
		if (month == HebMonth.Teveth || month == HebMonth.Adar_II || month == HebMonth.Adar || month == HebMonth.Iyyar || month == HebMonth.Tammuz || month == HebMonth.Elul)
			return 29;

		var hebrew_year_length = HebDate2.IsLeapYear(year + 1) - HebDate2.IsLeapYear(year);
		if (month == HebMonth.Heshvan) {
			if (hebrew_year_length == 355 || hebrew_year_length == 385)
				return 30;
			return 29;
		}
		if (month == HebMonth.Kislev) {
			if (hebrew_year_length == 353 || hebrew_year_length == 383)
				return 29;
			return 30;
		}
	},


	HebDate2.prototype.toString = function(lang='EN', type=0) {
//		var MONTH_NAME_EN = ["", "Tishrei", "Cheshvan", "Kislev", "Teves", "Shevat", "Adar I",	"Adar", "Nissan", "Iyar", "Sivan", "Tamuz", "Av",	   "Elul", "Adar II"];
//		var MONTH_NAME_HE = ["", "תשרי",	"מר-חשון", "כסלו",   "טבת",   "שבט",   "אדר-ראשון", "אדר", "ניסן",   "אייר", "סיון", "תמוז",  "מנחם-אב", "אלול", "אדר-שני"];

		var MONTH_NAME_EN = ["", "Tishrei", "Cheshvan", "Kislev", "Teves", "Shevat", "Adar", "Adar I", "Adar II", "Nissan", "Iyar", "Sivan", "Tamuz", "Av", "Elul"];
		var MONTH_NAME_HE = ["", "תשרי", "מר-חשון", "כסלו", "טבת", "שבט", "אדר", "אדר-ראשון", "אדר-שני", "ניסן", "אייר", "סיון", "תמוז", "מנחם-אב", "אלול"];


		var dHebEN = MONTH_NAME_EN[Number(this.getMonthSerialIndex())];
		var dHebHE = MONTH_NAME_HE[Number(this.getMonthSerialIndex())];
//		if (HebDate2.IsLeapYear(Number(this._hYear))) { dHebEN = MONTH_NAME_EN[14]; dHebHE = MONTH_NAME_HE[14] };

		dHebENLong = this._hDay + ' (' + dHebEN + ') ' + this._hYear;
		dHebENShort = this._hDay + ' ' + dHebEN;
		dHebHELong = HebDate2.Gimatria(this._hDay) + ' ' + dHebHE + ' ' + HebDate2.Gimatria(this._hYear);
		dHebHEShort = HebDate2.Gimatria(this._hDay) + ' ' + dHebHE;
		var dGreg = this._CivDate.getDate() + '/' + (this._CivDate.getMonth()+1) + '/' + this._CivDate.getFullYear();

		if (type == 1)
			return dGreg;
		else if (type == 2)
			return ((lang == 'HE') ? dHebHELong : dHebENLong);
		else if (type == 3)
			return ((lang == 'HE') ? dHebHEShort : dHebENShort);
		else
			return dGreg + ' - ' + ((lang=='HE') ? dHebHE : dHebEN);
	},
	HebDate2.prototype.toStringOLD = function() {
		return this._CivDate.toString() + ' <-> ' + HebDate2.FormatDateH([this._hDay, this._hMonth, this._hYear]);
	},
	HebDate2.prototype.GetHebrewDate = function() {
		return HebDate2.Gimatria(this._hDay) + ' ' + this._MONTH_NAME_HEB[this._hMonth] + ' ' + HebDate2.Gimatria(this._hYear);
	},


	HebDate2.prototype.getLocation = function() {
		return this._Location;
	},
	HebDate2.prototype.getCivDate = function() {
		return this._CivDate;
	},
	HebDate2.prototype.getDay = function () {
		return this._hDay;
	},
	HebDate2.prototype.getMonth = function () {
		return this._hMonth;
	},
	HebDate2.prototype.getMonthSerialIndex = function () {
		var tmpMonth = this._hMonth;

		if (tmpMonth >= 8) tmpMonth++;
		else if (tmpMonth == 6) tmpMonth++;
		else if (tmpMonth == 7) HebDate2.IsLeapYear(this._hYear) ? tmpMonth++ : tmpMonth--;

		return tmpMonth;
	}
	HebDate2.prototype.getYear = function() {
		return this._hYear;
	}

/*
	IsAddar_II() {
		return (this._hMonth == HebMonth.Adar_II && this.IsLeapYear(this._hYear));
	}
	getDaysInMonth() {
		return HebDate2.hebrew_days_in_month(this._hMonth, this._hYear);
	}
	getWeekday() {
		return (this._CivDate.getDay()+1);
	}
	IsLeapYear() {
		return HebDate2.IsLeapYear(this._hYear);
	}
	IsShanaShlema() {
		return ((HebDate2.hebrew_days_in_month(HebMonth.Heshvan, this._hYear) == 30) && (HebDate2.hebrew_days_in_month(HebMonth.Kislev, this._hYear) == 30));
	}
	AddDays(days) {
		var tmp = new Date(this._CivDate.getTime());
		tmp.setDate(tmp.getDate() + days);
		return new HebDate({ CivDate: tmp, location: this._Location });
	}
	DayDiff(DateA, DateB) {
		return HebDate2.DayDiff(DateA, DateB);
	}

	getTorahShiurPortionID() {
		var t = new Portion(this);
		return t.getShiurPortionID();
	}

	IsPesach(){
		return (this._hMonth == HebMonth.Nissan && ((this._hDay >= 15 && this._hDay <= 21) || (!this._Location.IsIsrael && this._hDay == 22)));
	}
	IsShavuot() {
		return (this._hMonth == HebMonth.Sivan && (this._hDay == 6 || (!this._Location.IsIsrael && this._hDay == 7)));
	}
	IsSukkot() {
		if (this._Location.IsIsrael)
			return (this._hMonth == HebMonth.Tishrei && (this._hDay >= 15 && this._hDay <= 22));

		return (this._hMonth == HebMonth.Tishrei && (this._hDay >= 15 && this._hDay <= 23));
	}
	IsErevRoshHashana() {
		return (this._hMonth == HebMonth.Elul && this._hDay == 29);
	}
	IsRoshHashana() {
		return (this._hMonth == HebMonth.Tishrei && (this._hDay == 1 || this._hDay == 2));
	}
	IsErevYomKippur() {
		return (this._hMonth == HebMonth.Tishrei && this._hDay == 9);
	}
	IsYomKippur() {
		return (this._hMonth == HebMonth.Tishrei && this._hDay == 10);
	}
	IsErevSukkot() {
		return (this._hMonth == HebMonth.Tishrei && this._hDay == 14);
	}
	DayOfChanukah() {
		if (!this.IsChanukah())
			return -1;

		var tmp1 = new HebDate(this._hYear, this._hMonth, this._hDay);
		var tmp2 = new HebDate(this._hYear, HebMonth.Kislev, 24);

		return HebDate2.DayDiff(tmp1.getCivDate(), tmp2.getCivDate());
	}
	IsChanukah() {
		if ((this._hMonth == HebMonth.Kislev && this._hDay >= 25) || (this._hMonth == HebMonth.Teveth && this._hDay <= 2))
			return true;

		return ((this._hMonth == HebMonth.Teveth) && (this.AddDays(-3).getDay() == 29));
	}
	IsOmer() {
		return ((this._hMonth == HebMonth.Nissan && this._hDay >= 16) || (this._hMonth == HebMonth.Iyyar) || (this._hMonth == HebMonth.Sivan && this._hDay <= 5));
	}
	getDayOfOmer() {
		if (!this.IsOmer())
			return 0;

		if (this._hMonth == HebMonth.Nissan)
			return (this._hDay - 15);
		else if (this._hMonth == HebMonth.Iyyar)
			return (this._hDay + 15);
		else if (this._hMonth == HebMonth.Sivan)
			return (this._hDay + 44);

		return 0;
	}
	IsShabatMevarchim() {
		return (this.getWeekday() == 7 && this._hDay >= 23 && this._hDay < 30);
	}
	IsRoshChodesh() {
		return ((this._hDay == 1 && this._hMonth != HebMonth.Tishrei) || this._hDay == 30);
	}
	IsErevPesach() {
		return (this._hMonth == HebMonth.Nissan && this._hDay == 14);
	}
	IsPesachSheni() {
		return (this._hMonth == HebMonth.Iyyar && this._hDay == 14);
	}
	IsIskor() {
		if (this._Location.IsIsrael)
			return ((this._hMonth == HebMonth.Tishrei && this._hDay == 22) || (this._hMonth == HebMonth.Nissan && this._hDay == 21) || (this.#_hMonth == HebMonth.Sivan && this.#_hDay == 6));

		return ((this.#_hMonth == HebMonth.Tishrei && this.#_hDay == 22) || (this.#_hMonth == HebMonth.Nissan && this.#_hDay == 22) || (this.#_hMonth == HebMonth.Sivan && this.#_hDay == 7));
	}
	IsIsruChag() {
		if (this.#_Location.IsIsrael)
			return ((this.#_hMonth == HebMonth.Tishrei && this.#_hDay == 23) || (this.#_hMonth == HebMonth.Nissan && this.#_hDay == 22) || (this.#_hMonth == HebMonth.Sivan && this.#_hDay == 7));

		return ((this.#_hMonth == HebMonth.Tishrei && this.#_hDay == 24) || (this.#_hMonth == HebMonth.Nissan && this.#_hDay == 23) || (this.#_hMonth == HebMonth.Sivan && this.#_hDay == 8));
	}
	IsErevShavuot() {
		return (this.#_hMonth == HebMonth.Sivan && this.#_hDay == 5);
	}
	IsAsetYemeyTshuva() {
		return (this.#_hMonth == HebMonth.Tishrei && (this.#_hDay >= 1 && this.#_hDay <= 10));
	}
	IsMashivHaruach() {
		return !((this.#_hMonth == HebMonth.Iyyar || this.#_hMonth == HebMonth.Sivan || this.#_hMonth == HebMonth.Tammuz || this.#_hMonth == HebMonth.Av || this.#_hMonth == HebMonth.Elul) || (this.#_hMonth == HebMonth.Nissan && this.#_hDay >= 15) || (this.#_hMonth == HebMonth.Tishrei && this.#_hDay < 22));
	}
	IsSummer() {
		return ((this.#_hMonth == HebMonth.Iyyar || this.#_hMonth == HebMonth.Sivan || this.#_hMonth == HebMonth.Tammuz || this.#_hMonth == HebMonth.Av || this.#_hMonth == HebMonth.Elul || this.#_hMonth == HebMonth.Tishrei) || (this.#_hMonth == HebMonth.Nissan && this.#_hDay >= 15) || (this.#_hMonth == HebMonth.Heshvan && this.#_hDay < 7));
	}
	IsWinter() {
		return (!this.IsSummer());
	}
	IsPurimKatan() {
		return (this.#_hMonth == HebMonth.Adar_I && this.#_hDay == 14);
	}
	IsPurim() {
		return ((this.#_hMonth == HebMonth.Adar || this.#_hMonth == HebMonth.Adar_II) && this.#_hDay == 14);
	}
	IsShushanPurim() {
		return ((this.#_hMonth == HebMonth.Adar || this.#_hMonth == HebMonth.Adar_II) && (this.#_hDay == 15));
	}
	IsTishaBeav() {
		return (
			(this.#_hMonth == HebMonth.Av) &&
			(
				(this.#_hDay == 9 && this.getWeekday() != 7) ||
				(this.#_hDay == 10 && this.getWeekday() == 1)
			)
		);
	}
	IsTuBishvat() {
		return ((this.#_hMonth == HebMonth.Shevat) && (this.#_hDay == 15));
	}
	IsLagBaomer() {
		return ((this.#_hMonth == HebMonth.Iyyar) && (this.#_hDay == 18));
	}
	Is10Betevet() {
		return ((this.#_hMonth == HebMonth.Teveth) && (this.#_hDay == 10));
	}
	Is17Betamuz() {
		return ((this.#_hMonth == HebMonth.Tammuz) && ((this.#_hDay == 17 && this.getWeekday() != 7) || (this.#_hDay == 18 && this.getWeekday() == 1)));
	}
	IsEsterFast() {
		return ((this.#_hMonth == HebMonth.Adar || this.#_hMonth == HebMonth.Adar_II) && ((this.#_hDay == 13 && this.getWeekday() != 7) || (this.#_hDay == 11 && this.getWeekday() == 5)));
	}
	IsGdaliaFast() {
		return ((this.#_hMonth == HebMonth.Tishrei) && ((this.#_hDay == 3 && this.getWeekday() != 7) || (this.#_hDay == 4 && this.getWeekday() == 1)));
	}
	IsFast() {
		return (this.IsTishaBeav() || this.Is10Betevet() || this.Is17Betamuz() || this.IsEsterFast() || this.IsGdaliaFast());
	}
	IsLedavid() {
		return ((this.#_hMonth == HebMonth.Av && this.#_hDay == 30) || (this.#_hMonth == HebMonth.Elul) || (this.#_hMonth == HebMonth.Tishrei && this.#_hDay <= 21));
	}
	IsMozaeyYomtov() {
		return (
			(this.#_hMonth == HebMonth.Tishrei && (this.#_hDay == 2 || this.#_hDay == 10 || this.#_hDay == 15 || this.#_hDay == 21)) ||
			(this.#_hMonth == HebMonth.Nissan && (this.#_hDay == 15 || this.#_hDay == 22)) ||
			(this.#_hMonth == HebMonth.Sivan && this.#_hDay == 6));
	}
	IsErruvTavshilin() {
		return (
			(this.#_hMonth == HebMonth.Sivan && this.#_hDay == 5 && this.getWeekday() == 5)
			|| (this.#_hMonth == HebMonth.Elul && this.#_hDay == 29 && this.getWeekday() == 4)
			|| (this.#_hMonth == HebMonth.Nissan && this.#_hDay == 20 && this.getWeekday() == 5)
			|| (this.#_hMonth == HebMonth.Nissan && this.#_hDay == 14 && this.getWeekday() == 4 && !this.#_Location.IsIsrael)
			|| (this.#_hMonth == HebMonth.Elul && this.#_hDay == 29 && this.getWeekday() == 4)
			|| (this.#_hMonth == HebMonth.Tishrei && (this.#_hDay == 14 || this.#_hDay == 21) && this.getWeekday() == 4 && !this.#_Location.IsIsrael)
		);
	}
	IsNoTachanun() {
		return (
			(this.#_hMonth == HebMonth.Nissan)
			|| (this.#_hMonth == HebMonth.Iyyar && (this.#_hDay == 14 || this.#_hDay == 18))
			|| (this.#_hMonth == HebMonth.Sivan && (this.#_hDay >= 1 && this.#_hDay <= 12))
			|| this.IsTishaBeav()
			|| (this.#_hMonth == HebMonth.Av && this.#_hDay == 15)
			|| (this.#_hMonth == HebMonth.Tishrei && (this.#_hDay >= 9 && this.#_hDay <= 30))
			|| (this.#_hMonth == HebMonth.Shevat && this.#_hDay == 15)
			|| ((this.#_hMonth == HebMonth.Adar || this.#_hMonth == HebMonth.Adar_I || this.#_hMonth == HebMonth.Adar_II) && (this.#_hDay >= 14 && this.#_hDay <= 15))
			|| this.IsPurim()
			|| this.IsShushanPurim()
			|| this.IsChanukah()
			|| this.IsRoshChodesh()
			|| (this.#_hMonth == HebMonth.Kislev && (this.#_hDay == 19 || this.#_hDay == 20))
			|| (this.#_hMonth == HebMonth.Tammuz && (this.#_hDay == 12 || this.#_hDay == 13))
		);
	}
	IsNoMinchaTachanun() {
		return (
			this.IsNoTachanun()
			|| (this.#_CivDate.getWeekday() == 5)
			|| (this.#_hMonth == HebMonth.Iyyar && (this.#_hDay == 17))
			|| (this.#_hMonth == HebMonth.Av && this.#_hDay == 14)
			|| (this.#_hMonth == HebMonth.Shevat && this.#_hDay == 14)
			|| (this.#_hDay == 29 && this.#_hMonth != HebMonth.Elul)
			|| (this.#_hMonth == HebMonth.Kislev && this.#_hDay == 18)
			|| ((this.#_hMonth == HebMonth.Adar || this.#_hMonth == HebMonth.Adar_I || this.#_hMonth == HebMonth.Adar_II) && (this.#_hDay >= 13 && this.#_hDay <= 15))
		);
	}
	IsTanyaLeapYear() {
		var y = this.getYear();

		if (this.getMonth() == HebMonth.Tishrei || this.getMonth() == HebMonth.Heshvan || (this.getMonth() == HebMonth.Kislev && this.getDay() < 19))
			y--;
		
		return HebDate2.IsLeapYear(y);
	}
*/

	// Overide Operators
	HebDate2.prototype.oprIsEqual = function(B) {
		return this.DayDiff(this._CivDate, B.getCivDate()) == 0;
	}
	HebDate2.prototype.oprIsNotEqual = function(B) {
		return !this.oprIsEqual(B);
	}
	HebDate2.prototype.oprIsGreaterThan = function(B) {
		return this.DayDiff(this._CivDate, B.getCivDate()) > 0;
	}
	HebDate2.prototype.oprIsLessThan = function(B) {
		return this.DayDiff(this._CivDate, B.getCivDate()) < 0;
	}
	HebDate2.prototype.oprIsGreaterThanEqual = function(B) {
		return this.DayDiff(this._CivDate, B.getCivDate()) >= 0;
	}
	HebDate2.prototype.oprIsLessThanEqual = function(B) {
		return this.DayDiff(this._CivDate, B.getCivDate()) <= 0;
	}
/*
}
*/	

//var x1 = new HebDate({ CivDate: new Date(2022,0,3) });
//var x2 = new HebDate({ HebYear: 5782, HebMonth: HebMonth.Shevat, HebDay: 1 });
