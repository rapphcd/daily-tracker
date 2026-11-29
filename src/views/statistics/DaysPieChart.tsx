import {
	Pie, PieChart
} from "recharts";
import {useTracking} from "../TrackingContext";

const legend = ["Sleep time", "Work time", "Other"]
const colors = ["#8884d8", "#82ca9d", "#FFBB28"]

function DaysPieChart() {
	const { logs } = useTracking();

	return (
		<>
			<div style={{
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				gap: "5px"
			}}>
				{
					Object.keys(logs).filter((a) => logs[a] != undefined && logs[a].sleep != undefined).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-4).map((k) => {
						const log = logs[k];
						if (log == undefined || log.sleep == undefined) return;
						const [m, j] = log.date.split("-").slice(1);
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
								<PieChart
									style={{width: '100%', height: 'fit-content', aspectRatio: 1}}
									responsive>
									<Pie
										data={[
											{
												name: "Sleep time",
												value: log.sleep.time / 60,
												fill: "#8884d8"
											},
											{
												name: "Work time",
												value: log.workTime,
												fill: "#82ca9d"
											},
											{
												name: "Other",
												value: 24 - log.workTime - (log.sleep.time / 60),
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
