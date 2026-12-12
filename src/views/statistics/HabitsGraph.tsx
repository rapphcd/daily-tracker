import {Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer} from "recharts";
import {useEffect, useState} from "react";
import {Logs} from "../../types";

const letters = ["A", "B", "C", "D", "E"]

interface Props {
	logs: Logs,
	archived: string[]
}

function HabitsGraph({logs, archived}: Props) {
	const [data, setData] = useState<{ habit: string, A: number, B: number, letter: string }[]>([]);

	useEffect(() => {
		const retrieveStats = () => {
			const prov: Record<string, { times: number, completed: number }> = {};

			for (const key of Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-30)) {
				const log = logs[key];
				if (log == undefined) continue;

				for (const k of Object.keys(log.habits)) {
					const habit = log.habits[k];

					if (habit == undefined || archived.includes(k)) continue;

					let regist = prov[k]

					if (regist == undefined) {
						regist = {times: 0, completed: 0}
					}

					regist.times += 1;

					const habitChecked = typeof habit == "boolean" && habit || typeof habit != "boolean" && habit?.completed

					if (habitChecked) {
						regist.completed += 1;
					}

					prov[k] = regist;
				}
			}
			return prov;
		}
		const getFormattedStats = () => {
			const stats = retrieveStats();
			const formatted: { habit: string, A: number, B: number, letter: string }[] = [];
			let idx = 0;
			for (const k of Object.keys(stats)) {
				const stat = stats[k];
				const lett = letters[idx];
				if (stat == undefined) continue;
				formatted.push({
					habit: k,
					A: stat.times,
					B: stat.completed,
					letter: lett != undefined ? lett : "A"
				});
				idx += 1;
			}
			return formatted;
		}


		setData(getFormattedStats());
	}, [logs]);

	return (
		<>
			{
				data.length >= 3 ? (
					<ResponsiveContainer width="100%" aspect={1.2} minWidth="10rem">
						<RadarChart outerRadius="70%" data={data}>
							<PolarGrid/>
							<PolarAngleAxis dataKey="habit" tickFormatter={(value: string) => {
								const item = data.find((v) => v.habit == value);
								return item ? item.letter : value;
							}}/>
							<Legend
								content={() => (
									<div style={{
										display: 'flex',
										justifyContent: 'center',
										gap: '5px',
										marginTop: '5px',
										flexWrap: "wrap"
									}}>
										{data.map((item, index) => (
											<div key={index} style={{fontSize: '10px'}}>
												<strong>{item.letter}</strong>: {item.habit}
											</div>
										))}
									</div>
								)}
							/>
							<PolarRadiusAxis/>
							<Radar name="n" dataKey="B" stroke="#8884d8" fill="#8884d8"
								   fillOpacity={0.6}/>
						</RadarChart>
					</ResponsiveContainer>
				) : (
					<div style={{
						width: '100%',
						height: '100%',
						display: "flex",
						justifyContent: "center",
						alignItems: "center"
					}}>
						<h3>Habits graph unavailable.</h3>
					</div>
				)
			}
		</>
	);
}

export default HabitsGraph;
