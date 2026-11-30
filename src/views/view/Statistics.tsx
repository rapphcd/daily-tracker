import {useEffect, useState} from "react";
import {Platform} from "obsidian";
import SleepWorkChart from "../statistics/SleepWorkChart";
import MoodStats from "../statistics/MoodStats";
import HabitsGraph from "../statistics/HabitsGraph";
import DaysPieChart from "../statistics/DaysPieChart";
import MoodEvolution from "../statistics/MoodEvolution";
import {Logs} from "../../types";
import SleepVS from "../statistics/SleepVS";

interface Props {
	logs: Logs,
	archived: string[]
}

function Statistics({ logs, archived } : Props) {
	const [avgSleep, setAvgSleep] = useState(0);
	const [avgWork, setAvgWork] = useState(0);

	function formatDuration(hoursFloat: number) {
		const totalMinutes = Math.round(hoursFloat * 60);
		const h = Math.floor(totalMinutes / 60);
		const m = totalMinutes % 60;

		return m === 0 ? `${h}h` : `${h}h ${m}m`;
	}

	useEffect(() => {
		const retrieveStats = () => {
			const sleep: { nb: number, hr: number } = {nb: 0, hr: 0};
			const work: { nb: number, hr: number } = {nb: 0, hr: 0};

			for (const key of Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-30)) {
				const log = logs[key];
				if (log == undefined) continue;

				if(log.sleep != undefined){
					sleep.nb += 1;
					sleep.hr += log.sleep.time / 60;
				}

				work.nb += 1;
				work.hr += log.workTime;
			}

			setAvgSleep(Math.round(1000 * (sleep.hr / (sleep.nb > 0 ? sleep.nb : 1))) / 1000)
			setAvgWork(Math.round(1000 * (work.hr / (work.nb > 0 ? work.nb : 1))) / 1000);
		}

		retrieveStats()
	}, [logs])

	return (
		<div style={{
			width: "100%"
		}}>
			<div className="daily-tracker-stats">
				<h2 className="daily-tracker-stats-title">Statistics (30d)</h2>
				<div className={Platform.isMobile
					? "statCont daily-tracker-stats-columns daily-tracker-stats-mobile"
					: "statCont daily-tracker-stats-columns"}
				>
					<div className="daily-tracker-stats-breakdown">
						<div className="daily-tracker-stats-card daily-tracker-stats-overview-card">
							<div className="daily-tracker-stats-averages">
								<h3 className="daily-tracker-stats-heading">Averages</h3>
								<div className="daily-tracker-average-values">
									<div>
										<p className="daily-tracker-average-value">{formatDuration(avgSleep)}</p>
										<p className="daily-tracker-average-label">Avg. Sleep</p>
									</div>
									<div>
										<p className="daily-tracker-average-value">{formatDuration(avgWork)}</p>
										<p className="daily-tracker-average-label">Avg. Work</p>
									</div>
								</div>
							</div>
							<div className="daily-tracker-sleep-work-chart">
								<SleepWorkChart logs={logs} />
							</div>
						</div>
						<div className="daily-tracker-stats-card daily-tracker-stats-overview-card">
							<MoodStats logs={logs} />
						</div>
						<div className="daily-tracker-stats-card daily-tracker-stats-compact-card">
							<HabitsGraph logs={logs} archived={archived}/>
						</div>
						<div className="daily-tracker-stats-card">
							<h3 className="daily-tracker-stats-heading">Last days</h3>
							<DaysPieChart logs={logs} />
						</div>
					</div>
				</div>
				<div style={{
					width: "100%",
					display: "flex",
					flexDirection: "column",
					gap: "1rem"
				}}>
					<div className="daily-tracker-stats-card daily-tracker-stats-compact-card">
						<h3 className="daily-tracker-stats-heading">Mood evolution</h3>
						<MoodEvolution logs={logs} />
					</div>

					<div className="daily-tracker-stats-card daily-tracker-stats-compact-card">
						<h3 className="daily-tracker-stats-heading">Sleep VS</h3>
						<SleepVS logs={logs} />
					</div>
				</div>
			</div>
		</div>
	);
}

export default Statistics;
