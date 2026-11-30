import {CartesianGrid, Line, LineChart, XAxis, YAxis} from "recharts";
import {Logs} from "../../types";
import {useEffect, useState} from "react";

interface Props {
	logs: Logs
}

function MoodEvolution({ logs } : Props) {
	const [data, setData] = useState<({ name: string, mood: 2 | 1 | 3 | 4 | 5 | undefined} | undefined)[]>()

	useEffect(() => {
		setData(Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-7).map((k) => {
			const log = logs[k];
			if (log == undefined) return undefined;
			const [m, j] = log.date.split("-").slice(1);
			return {name: `${j}/${m}`, mood: log.mood};
		}))
	}, [])

	if (data === undefined) return null;

	return (
		<LineChart
			style={{width: '100%', aspectRatio: 1.618, minWidth: "10rem", margin: 'auto'}} responsive compact={false}
			data={data}>
			<CartesianGrid strokeDasharray="5 5"/>
			<XAxis dataKey="name"/>
			<YAxis domain={[1,5]} width="auto"/>
			<Line type="monotone" dataKey="mood"/>
		</LineChart>
	)
}

export default MoodEvolution;
