import {useEffect, useState} from "react";
import {Logs} from "../../types";

const moodEmojis = {
	"1": "☹️",
	"2": "😕",
	"3": "😐",
	"4": "😀",
	"5": "😁",
}

interface Props {
	logs: Logs
}

function MoodStats({ logs } : Props) {
	const [moodStats, setMoodStats] = useState<{
		1: number,
		2: number,
		3: number,
		4: number,
		5: number,
		days: number
	}>({
		"1": 0,
		"2": 0,
		"3": 0,
		"4": 0,
		"5": 0,
		days: 0
	});

	useEffect(() => {
		const calculateMoodStats = () => {
			const stats = {
				"1": 0,
				"2": 0,
				"3": 0,
				"4": 0,
				"5": 0,
				days: 0
			};
			for (const key of Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-30)) {
				const log = logs[key];
				if (log == undefined || log.mood == undefined) continue;
				const mood: "1" | "2" | "3" | "4" | "5" = `${log.mood}`;
				stats[mood] += 1;
				stats.days += 1;
			}
			for (const key of Object.keys(stats) as (keyof typeof stats)[]) {
				if (key == "days") continue;
				stats[key] = (stats[key] / stats.days) * 100 | 0;
			}
			setMoodStats(stats);
		}

		calculateMoodStats();

	}, [logs])

	return (
		<div style={{
			flex: "1",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			gap: "0.5rem"
		}}>
			{
				moodStats.days > 0 && (Object.keys(moodStats) as (keyof typeof moodStats)[]).filter((k) => k != "days").map((k) => (
					<div key={k} style={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						gap: "0.5rem"
					}}>
						<div>{moodEmojis[k]}</div>
						<div>{moodStats[k]}%</div>
					</div>
				))
			}
		</div>
	)
}

export default MoodStats;
