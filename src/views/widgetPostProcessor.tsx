import MoodEvolution from "./statistics/MoodEvolution";
import DailyTracker from "../main";
import {MarkdownPostProcessorContext} from "obsidian";
import {createRoot} from "react-dom/client";
import MoodStats from "./statistics/MoodStats";
import SleepVS from "./statistics/SleepVS";
import SleepWorkChart from "./statistics/SleepWorkChart";
import HabitsGraph from "./statistics/HabitsGraph";
import DaysPieChart from "./statistics/DaysPieChart";

export const widgetPostProcessor = (element : HTMLElement, context: MarkdownPostProcessorContext, plugin : DailyTracker) => {
	const codeblocks = element.findAll('code');

	for (let codeblock of codeblocks) {
		const text = codeblock.innerText.trim();
		if (text.startsWith("daily-tracker")) {
			const root = createRoot(codeblock);

			const type = text.split(":")[1];

			switch (type) {
				case "mood_evolution":
					root.render(<MoodEvolution logs={plugin.settings.logs}/>)
					break;
				case "mood_percents":
					root.render(<MoodStats logs={plugin.settings.logs}/>)
					break;
				case "sleep_vs":
					root.render(<SleepVS logs={plugin.settings.logs}/>)
					break;
				case "sleep_work":
					root.render(<SleepWorkChart logs={plugin.settings.logs}/>)
					break;
				case "habits":
					root.render(<HabitsGraph logs={plugin.settings.logs} archived={plugin.settings.archivedHabits}/>)
					break;
				case "days_composition":
					root.render(<DaysPieChart logs={plugin.settings.logs}/>)
					break;
			}
		}
	}
}
