import {CartesianGrid, Legend, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis} from "recharts";
import {Logs} from "../../types";
import {useEffect, useState} from "react";

interface Props {
	logs: Logs
}

function SleepVS({logs}: Props) {
	const [data, setData] = useState<({
		name: string,
		sleep: number,
		mood: 2 | 1 | 3 | 4 | 5 | undefined
	} | undefined)[]>()

	useEffect(() => {
		setData(Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-7).map((k) => {
			const log = logs[k];
			if (log == undefined) return undefined;
			const [m, j] = log.date.split("-").slice(1);
			return {name: `${j}/${m}`, sleep: (log.sleep?.time || 0) / 60, mood: log.mood};
		}))
	}, [])

	if (data === undefined) return null;

	return (
		<ResponsiveContainer width="100%" aspect={1.618} minWidth="10rem" style={{margin: 'auto'}}>
			<ScatterChart>
				<CartesianGrid strokeDasharray="5 5"/>
				<XAxis dataKey="sleep" type={"number"} unit="hrs"/>
				<YAxis dataKey="mood" domain={[0, 5]} width={35}/>
				<Tooltip/>
				<Legend/>
				<Scatter name="Sleep VS mood" fill={"#8884d8"} data={data}/>
			</ScatterChart>
		</ResponsiveContainer>
	)
}

export default SleepVS;
