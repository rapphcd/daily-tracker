import {CustomTracker, Habit, Logs} from './types';
import { App, PluginSettingTab, SettingDefinitionItem, SettingDefinitionRender } from 'obsidian';
import DailyTracker from './main';
import CustomTrackerModal from './views/CustomTrackerModal';
import {exportFile} from "./views/utils/settings";
import {weekdays} from "./views/utils/logs";

export interface DailyTrackerSettings {
	habits: Habit[] | string[];
	logs: Logs;
	archivedHabits: string[];
	streaks: boolean;
	customTrackers: CustomTracker[]
}

export const DEFAULT_SETTINGS: DailyTrackerSettings = {
	habits: [
		{ name: 'Lire', completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined } },
		{ name: 'Sport', completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined } },
		{ name: 'Détente', completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined } }
	],
	archivedHabits: [],
	logs: {},
	streaks: true,
	customTrackers: []
};

export class SettingsTab extends PluginSettingTab {
	plugin: DailyTracker;

	constructor(app: App, plugin: DailyTracker) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const { habits, archivedHabits, customTrackers } = this.plugin.settings;
		const activeHabitCount = habits.filter((habit) => !archivedHabits.includes(typeof habit == "string" ? habit : habit.name)).length;

		return [
			{
				type: 'group',
				heading: 'Habits',
				items: [
					{
						name: 'Habit streaks',
						desc: 'Enable or disable habit streaks.',
						control: { type: 'toggle', key: 'streaks' },
					},
					{
						name: 'Create',
						desc: 'Create a new habit.',
						render: (setting) => {
							let newHabit = '';
							setting
								.addText((text) => text.setPlaceholder('Habit name').onChange((value) => {
									newHabit = value;
								}))
								.addButton((button) => button
									.setButtonText('Add')
									.setDisabled(activeHabitCount >= 5)
									.onClick(async () => {
										if (newHabit === '' || habits.find((h) => (typeof h == "string" ? h : h.name) == newHabit)) return;

										const formatedHab : Habit[] = habits.map((hab) => typeof hab == "string" ? { name: hab, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined}, completed: false } : hab)
										this.plugin.settings.habits = formatedHab
										this.plugin.settings.habits.push({ name: (newHabit), completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined }});

										await this.saveAndRefresh();
									}));
						},
					},
					...habits.map((hab) => typeof hab == "string" ? { name: hab, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined}, completed: false } : hab).map((habit): SettingDefinitionRender => {
						const isArchived = archivedHabits.includes(habit.name);
						return {
							name: habit.name,
							render: (setting) => {
								setting
									.addButton((button) => button
										.setIcon(isArchived ? 'archive-x' : 'archive')
										.setTooltip(isArchived ? 'Restore habit' : 'Archive habit')
										.setDisabled(isArchived && activeHabitCount >= 5)
										.onClick(async () => {
											if (isArchived) {
												this.plugin.settings.archivedHabits = archivedHabits.filter((name) => name !== habit.name);
											} else {
												archivedHabits.push(habit.name);
											}
											await this.saveAndRefresh();
										}))
									.addButton((button) => button
										.setIcon('trash')
										.setTooltip('Delete habit')
										.setDestructive()
										.onClick(async () => {

											const formatedHab : Habit[] = habits.map((hab) => typeof hab == "string" ? { name: hab, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined}, completed: false } : hab)

											this.plugin.settings.habits = formatedHab.filter((hab) => hab.name != habit.name);

											await this.saveAndRefresh();
										}));
							},
						};
					}),
				],
			},
			{
				type: 'group',
				heading: 'Custom trackers',
				items: [
					{
						name: 'Create',
						desc: 'Create a custom tracker.',
						render: (setting) => {
							setting.addButton((button) => button
								.setIcon('plus')
								.setTooltip('Create custom tracker')
								.onClick(() => {
									const modal = new CustomTrackerModal(this.app, this.plugin);
									const onClose = modal.onClose.bind(modal);
									modal.onClose = () => {
										onClose();
										this.update();
									};
									modal.open();
								}));
						},
					},
					...customTrackers.map((customTracker): SettingDefinitionRender => {

						let desc = "No frequency"

						if(customTracker.frequency?.type == "weekdays"){
							desc = `${customTracker.frequency.days?.sort((a, b) => a < b ? -1 : 1).map((d) => `${weekdays.find((i) => i.id == d)?.name}`).join(", ")}`
						}

						if(customTracker.frequency?.type == "interval"){
							desc = customTracker.frequency.interval?.interval == 1 ? "Everyday" : `Every ${customTracker.frequency.interval?.interval} days.`
						}

						return {
							name: customTracker.name,
							desc: desc,
							render: (setting) => {
								setting.addButton((button) => button
									.setIcon('trash')
									.setTooltip('Delete custom tracker')
									.setDestructive()
									.onClick(async () => {
										this.plugin.settings.customTrackers = customTrackers.filter((tracker) => tracker.name !== customTracker.name);
										await this.saveAndRefresh();
									}));
							},
						};
					}),
				],
			},
			{
				type: 'group',
				heading: 'Data',
				items: [
					{
						name: 'Export',
						desc: 'Export your data.',
						render: (setting) => {
							setting.addButton((button) => button
								.setIcon('download')
								.setTooltip('Download export file')
								.onClick(async () => {
									const data : unknown = await this.plugin.loadData();

									exportFile(
										"dailytracker-backup.json",
										JSON.stringify(data, null, 2),
										"application/json"
									);
								}));
						},
					}
				],
			}
		];
	}

	private async saveAndRefresh(): Promise<void> {
		await this.plugin.saveSettings();
		this.app.workspace.trigger('daily-tracker:habits-updated');
		this.update();
	}
}
