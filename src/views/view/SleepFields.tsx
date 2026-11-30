interface Props {
	start: string;
	end: string;
	duration: number;
	onStartChange: (value: string) => void;
	onEndChange: (value: string) => void;
}

export default function SleepFields({start, end, duration, onStartChange, onEndChange}: Props) {
	const hours = Math.floor(duration / 60);
	const minutes = duration % 60;

	return (
		<div className="daily-tracker-recap-subcard daily-tracker-sleep" style={{
			minHeight: "100%"
		}}>
			<h3 className="daily-tracker-duration-heading">
				Sleep ({hours}h{minutes !== 0 ? ` ${minutes}m` : ""})
			</h3>
			<div className="settings-item-control daily-tracker-sleep-controls">
				<p>from</p>
				<input
					type="time"
					step={600}
					className="dropdown"
					value={start}
					onChange={(e) => onStartChange(e.target.value)}
				/>
				<p>to</p>
				<input
					type="time"
					step={600}
					className="dropdown"
					value={end}
					onChange={(e) => onEndChange(e.target.value)}
				/>
			</div>
		</div>
	);
}
