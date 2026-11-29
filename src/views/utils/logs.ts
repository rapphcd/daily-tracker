import {DailyLog} from "../../types";

export const defaultLog = (date: string, hab: Record<string, { completed: boolean, archived: boolean | string }>) : DailyLog => (
	{habits: hab, sleep: {time: 0, start: "", end: ""}, summary: "", workTime: 0, date: date, mood: 3}
)
