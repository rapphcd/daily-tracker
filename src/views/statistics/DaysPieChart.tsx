import {
	Pie, PieChart, ResponsiveContainer
} from "recharts";
import {Logs} from "../../types";
import {useEffect, useState} from "react";

const legend = ["Sleep time", "Work time", "Other"]
const colors = ["#8884d8", "#82ca9d", "#FFBB28"]

interface Props {
	logs: Logs
}

function DaysPieChart({logs}: Props) {
	const [data, setData] = useState<string[]>([])

	useEffect(() => {
		setData(Object.keys(logs).filter((a) => logs[a] != undefined).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-7))
	}, [])

	if (data.length == 0) return null;

	return (
		<>
			<div style={{
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				gap: "5px"
			}}>
				{
					data.map((k) => {
						const log = logs[k];
						if (log == undefined) return;
						const [m, j] = log.date.split("-").slice(1);

						let otherTime = 0
						if (log.sleep == undefined) {
							otherTime = 24 - log.workTime;
						} else {
							otherTime = 24 - log.workTime - (log.sleep.time / 60)
						}
						if (otherTime < 0) {
							otherTime = 0
						}
						return (
							<div key={log.date} style={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center`",
								width: "100%"
							}}>
								<h4 style={{
									margin: "0",
									paddingBottom: "10px",
									fontSize: "9px",
								}}>{j}/{m}</h4>
								<ResponsiveContainer width="100%" aspect={1}>
									<PieChart>
										<Pie
											data={[
												{
													name: "Sleep time",
													value: (log.sleep != undefined ? log.sleep.time : 0) / 60,
													fill: "#8884d8"
												},
												{
													name: "Work time",
													value: log.workTime,
													fill: "#82ca9d"
												},
												{
													name: "Other",
													value: otherTime,
													fill: "#FFBB28"
												}
											]}
											cx="50%"
											cy="50%"
											innerRadius="75%"
											outerRadius="100%"
											cornerRadius="50%"
											fill="#8884d8"
											paddingAngle={5}
											dataKey="value"
											isAnimationActive={true}
										/>
									</PieChart>
								</ResponsiveContainer>
							</div>
						)
					})
				}
			</div>
			<div style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
				{legend.map((label, index) => (
					<div key={index} style={{
						display: 'flex',
						alignItems: 'center',
						gap: '8px',
						fontSize: "10px",
						textWrap: "nowrap"
					}}>
						<div style={{
							width: '12px',
							height: '12px',
							backgroundColor: colors[index]
						}}/>
						<span>{label}</span>
					</div>
				))}
			</div>
		</>
	)
}

export default DaysPieChart;
