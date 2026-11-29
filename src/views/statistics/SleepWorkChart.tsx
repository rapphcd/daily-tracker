import {Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis} from "recharts";
import {useTracking} from "../TrackingContext";

function SleepWorkChart() {
	const { logs, setActiveLog} = useTracking();

	return (
		<BarChart
			style={{width: '100%', height: "fit-content", aspectRatio: 0.8}}
			responsive
			data={Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-7).map((k) => {
				const log = logs[k];
				if (log == undefined) return undefined;
				const [m, j] = log.date.split("-").slice(1);
				if (log.sleep != undefined) {
					return {
						name: `${j}/${m}`,
						sleeptime: Math.round((log.sleep.time / 60) * 100) / 100,
						worktime: log.workTime
					}
				}
				return {name: `${j}/${m}`, sleeptime: 0, worktime: 0};
			})}
			margin={{
				top: 5,
				right: 0,
				left: 0,
				bottom: 5,
			}}
		>
			<CartesianGrid strokeDasharray="3 3"/>
			<XAxis dataKey="name"/>
			<YAxis width="auto"/>
			<Tooltip labelStyle={{color: 'var(--text-normal)'}} contentStyle={{
				backgroundColor: 'var(--background-primary)',
				borderColor: 'var(--background-modifier-border)'
			}}/>
			<Legend/>
			<Bar dataKey="sleeptime" fill="#8884d8"
				 activeBar={{fill: '#8884d8', stroke: 'black'}} onClick={(b) => {
				if (b.name != undefined) setActiveLog(b.name, false);
			}} radius={[3, 3, 0, 0]}/>
			<Bar dataKey="worktime" fill="#82ca9d"
				 activeBar={{fill: '#82ca9d', stroke: 'black'}} onClick={(b) => {
				if (b.name != undefined) setActiveLog(b.name, false);
			}} radius={[3, 3, 0, 0]}/>
		</BarChart>
	)
}


export default SleepWorkChart;
