import {Habit} from "../../types";

export function exportFile(
	filename: string,
	content: string,
	type: string = "text/plain"
) {
	const blob = new Blob([content], { type });
	const url = URL.createObjectURL(blob);

	const link = createEl("a");
	link.href = url;
	link.download = filename;

	activeDocument.body.appendChild(link);
	link.click();
	link.remove();

	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const normalizedHabits = (habits: string[] | Habit[]) : Habit[] => {
	return habits.map((hab) => typeof hab == "string" ? { name: hab, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined}, completed: false } : hab)
}
