# MMM-Birthdays

Shows events that recur on a Hebrew date, such as birthdays, anniversaries and yahrzeits, a set number of days before they occur, with the number of years. The dates are calculated in the browser; no network access is needed.

A module for [MagicMirror²](https://magicmirror.builders).

## Installation

```sh
cd ~/MagicMirror/modules
git clone https://github.com/glissak/MMM-Birthdays.git
```

No `npm install` is needed.

## Configuration

```js
// At the top of config.js, before "let config = {":
var HebMonth = { Tishrei: 1, Heshvan: 2, Kislev: 3, Teveth: 4, Shevat: 5, Adar_I: 6, Adar_II: 7, Adar: 7, Nissan: 8, Iyyar: 9, Sivan: 10, Tammuz: 11, Av: 12, Elul: 13 };

// In the modules list:
{
	module: "MMM-Birthdays",
	position: "top_right",
	config: {
		header: "ארועים / ימי הולדת",
		eventes: [
			{ color: "green", symbol: "birthday-cake", title: "יום הולדת דוגמה", hebDate: { year: 5760, month: HebMonth.Kislev, day: 25 }, daysPeriod: 30 },
			{ symbol: "fire", title: "יארצייט דוגמה", hebDate: { year: 5750, month: HebMonth.Nissan, day: 15 }, daysPeriod: 14 }
		]
	}
},
```

| Option | Default | Description |
| --- | --- | --- |
| `eventes` | none | List of events (the option name is spelled this way). Each has `title`, `hebDate` (`year`, `month`, `day`), and optionally `symbol` (a Font Awesome icon name), `color` and `daysPeriod` |
| `header` | `ארועים / ימי הולדת` | Title above the list |
| `daysPeriod` | `3` | How many days before an event it starts to show, when the event does not set its own |
| `updateInterval` | 1 hour | Refresh interval, in milliseconds |

## License

MIT. See [LICENSE](LICENSE).
