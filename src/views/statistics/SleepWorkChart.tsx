import {Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import {Logs} from "../../types";
import {useEffect, useState} from "react";

interface Props {
	logs: Logs
}

function SleepWorkChart({logs}: Props) {
	const [data, setData] = useState<({ name: string, sleeptime: number, worktime: number } | undefined)[]>()

	useEffect(() => {
		setData(Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-7).map((k) => {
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
			return {name: `${j}/${m}`, sleeptime: 0, worktime: log.workTime};
		}))
	}, [])

	if (data === undefined) return null;

	return (
		<ResponsiveContainer width="100%" aspect={0.8} minWidth="10rem" maxHeight={480}>
			<BarChart
				data={data}
				margin={{
					top: 5,
					right: 0,
					left: 0,
					bottom: 5,
				}}
			>
				<CartesianGrid strokeDasharray="3 3"/>
				<XAxis dataKey="name"/>
				<YAxis width={50}/>
				<Tooltip labelStyle={{color: 'var(--text-normal)'}} contentStyle={{
					backgroundColor: 'var(--background-primary)',
					borderColor: 'var(--background-modifier-border)'
				}}/>
				<Legend/>
				<Bar dataKey="sleeptime" fill="#8884d8"
					 activeBar={{fill: '#8884d8', stroke: 'black'}} radius={[3, 3, 0, 0]}/>
				<Bar dataKey="worktime" fill="#82ca9d"
					 activeBar={{fill: '#82ca9d', stroke: 'black'}} radius={[3, 3, 0, 0]}/>
			</BarChart>
		</ResponsiveContainer>
	)
}


export default SleepWorkChart;
