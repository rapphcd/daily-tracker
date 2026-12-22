import {CustomTracker, Habit, Logs, PomodoroSettings} from './types';
import { App, PluginSettingTab, SettingDefinitionItem, SettingDefinitionRender } from 'obsidian';
import DailyTracker from './main';
import CustomTrackerModal from './views/CustomTrackerModal';
import {exportFile, normalizedHabits} from "./views/utils/settings";
import {weekdays} from "./views/utils/logs";
import HabitCreationModal from "./views/HabitCreationModal";

export interface DailyTrackerSettings {
	habits: Habit[] | string[];
	logs: Logs;
	archivedHabits: string[];
	streaks: boolean;
	customTrackers: CustomTracker[];
	pomodoro: PomodoroSettings,
	openVienButton: boolean,
}

export const DEFAULT_SETTINGS: DailyTrackerSettings = {
	habits: [
		{ name: 'Read', completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined } },
		{ name: 'Exercise', completed: false, frequency: { type: "weekdays", days: [1,3,6], interval: undefined } },
		{ name: 'Courses', completed: false, frequency: { type: "weekdays", days: [1,2,3,4,5], interval: undefined } }
	],
	archivedHabits: [],
	logs: {},
	streaks: true,
	customTrackers: [{
		name: "Productivity",
		color: "#00b3ff",
		tracker: {
			goal: 0,
			type: "rate",
			value: 3
		},
		frequency: {
			type: "weekdays",
			days: [1, 2, 3, 4, 5, 6, 7,],
			interval: undefined
		}
	}],
	pomodoro: {
		focus: 1500,
		short_pause: 300,
		long_pause: 600,
		sounds: false
	},
	openVienButton: false
};

export class SettingsTab extends PluginSettingTab {
	plugin: DailyTracker;

	constructor(app: App, plugin: DailyTracker) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const { habits, archivedHabits, customTrackers } = this.plugin.settings;
		const activeHabitCount = normalizedHabits(habits).filter((habit) => !archivedHabits.includes(habit.name)).length;

		return [
			{
				type: "group",
				heading: "General",
				items: [
					{
						name: 'Open view from status bar',
						desc: 'Add a button to open the Tracking view directly from status bar.',
						render: (setting) => {
							setting.addToggle((toggle) => toggle
								.setValue(this.plugin.settings.openVienButton)
								.onChange(async (v) => {
									this.plugin.settings.openVienButton = v;
									await this.plugin.saveSettings();
								}))
						}
					}
				]
			},
			{
				type: 'group',
				heading: 'Habits',
				items: [
					{
						name: 'Habit streaks',
						desc: 'Enable or disable habit streaks.',
						render: (setting) => {
							setting.addToggle((toggle) => toggle
								.setValue(this.plugin.settings.streaks)
								.onChange(async (v) => {
									this.plugin.settings.streaks = v;
									await this.saveAndRefresh();
								}))
						}
					},
					{
						name: 'Create',
						desc: 'Create a new habit.',
						render: (setting) => {
							setting.addButton((button) => button
								.setIcon('plus')
								.setTooltip('Create habit')
								.setDisabled(activeHabitCount >= 5)
								.onClick(() => {
									const modal = new HabitCreationModal(this.app, this.plugin);
									const onClose = modal.onClose.bind(modal);
									modal.onClose = () => {
										onClose();
										this.update();
									};
									modal.open();
								}));
						},
					},
					...normalizedHabits(habits).map((habit): SettingDefinitionRender => {
						const isArchived = archivedHabits.includes(habit.name);
						let desc = "No frequency"

						if(habit.frequency?.type == "weekdays"){
							desc = `${habit.frequency.days?.sort((a, b) => a < b ? -1 : 1).map((d) => `${weekdays.find((i) => i.id == d)?.name}`).join(", ")}`
							if(habit.frequency.days?.length == 7){
								desc = "Everyday"
							}
						}

						if(habit.frequency?.type == "interval"){
							desc = habit.frequency.interval?.interval == 1 ? "Everyday" : `Every ${habit.frequency.interval?.interval} days.`
						}

						return {
							name: habit.name,
							desc: desc,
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
											this.plugin.settings.habits = normalizedHabits(habits).filter((hab) => hab.name != habit.name);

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
							if(customTracker.frequency.days?.length == 7){
								desc = "Everyday"
							}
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
				heading: 'Pomodoro',
				items: [
					{
						name: 'Sounds',
						desc: 'Enables sounds when you enter focus, short pause or long pause.',
						render: (setting) => {
							setting.addToggle((toggle) => toggle
								.setValue(this.plugin.settings.pomodoro.sounds)
								.onChange(async (v) => {
									this.plugin.settings.pomodoro.sounds = v;
									await this.saveAndRefresh();
								}))
						}
					},
					{
						name: 'Focus duration',
						desc: 'How long do you want the focus to be ?',
						render: (setting) => {
							setting.addText((text) => text
								.setPlaceholder('Ex. 25')
								.setValue(Math.floor(this.plugin.settings.pomodoro.focus / 60).toString())
								.onChange(async (v) => {
									this.plugin.settings.pomodoro.focus = parseInt(v)*60
									await this.plugin.saveSettings();
								}));
						},
					},
					{
						name: 'Pause duration',
						desc: 'How long do you want the pause to be ?',
						render: (setting) => {
							setting.addText((text) => text
								.setPlaceholder('Ex. 5')
								.setValue(Math.floor(this.plugin.settings.pomodoro.short_pause / 60).toString())
								.onChange(async (v) => {
									this.plugin.settings.pomodoro.short_pause = parseInt(v)*60
									this.plugin.settings.pomodoro.long_pause = (parseInt(v)*3)*60
									await this.plugin.saveSettings();
								}));
						},
					}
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
