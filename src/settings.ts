import {CustomTracker, Logs} from "./types";
import {App, PluginSettingTab, Setting, SettingGroup} from "obsidian";
import DailyTracker from "./main";
import CustomTrackerModal from "./views/CustomTrackerModal";

export interface DailyTrackerSettings {
	habits: string[];
	logs: Logs,
	archivedHabits: string[],
	streaks: boolean,
	customTrackers: CustomTracker[]
}

export const DEFAULT_SETTINGS: DailyTrackerSettings = {
	habits: ["Lire", "Sport", "Détente"],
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

	display(): void {
		let { containerEl } = this;

		let newHab = ""

		containerEl.empty();

		new Setting(containerEl).setName('Habits').setHeading()

		new Setting(containerEl)
			.setName("Habit streaks")
			.setDesc("Enable/disable habits streaks.")
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.streaks)
					.onChange((v) => {
						this.plugin.settings.streaks = v;
						this.display();
					}));

		new Setting(containerEl)
			.setName('Create')
			.setDesc("Create a new habit.")
			.addText((text) =>
				text
					.setPlaceholder('')
					.setValue(newHab)
					.onChange(async (value) => {
						newHab = value;
					})
			)
			.addButton((button) =>
				button
					.setButtonText("Add")
					.setDisabled(this.plugin.settings.habits.filter((hab) => !this.plugin.settings.archivedHabits.includes(hab)).length >= 5)
					.onClick(async () => {
						if(newHab == "" || this.plugin.settings.habits.includes(newHab)) return;
						this.plugin.settings.habits.push(newHab);
						await this.plugin.saveSettings();
						this.plugin.app.workspace.trigger("daily-tracker:habits-updated");
						this.display();
					}));

		for (const hab of this.plugin.settings.habits) {
			new Setting(containerEl)
				.setName(hab)
				.addButton((button) =>
					button
						.setIcon(this.plugin.settings.archivedHabits.includes(hab) ? "archive-x" : "archive")
						.setDisabled(this.plugin.settings.habits.filter((ha) => !this.plugin.settings.archivedHabits.includes(ha)).length >= 5 && this.plugin.settings.archivedHabits.includes(hab))
						.onClick(async () => {
							if(this.plugin.settings.archivedHabits.includes(hab)){
								this.plugin.settings.archivedHabits = this.plugin.settings.archivedHabits.filter((h) => h != hab)
							} else {
								this.plugin.settings.archivedHabits.push(hab)
							}
							await this.plugin.saveSettings();
							this.plugin.app.workspace.trigger("daily-tracker:habits-updated");
							this.display();
						}))
				.addButton((button) =>
					button
						.setIcon("trash")
						.setWarning()
						.onClick(async () => {
							this.plugin.settings.habits = this.plugin.settings.habits.filter((h) => h != hab)
							await this.plugin.saveSettings();
							this.plugin.app.workspace.trigger("daily-tracker:habits-updated");
							this.display();
						}));
		}

		new Setting(containerEl).setName('Custom trackers').setHeading()
		new Setting(containerEl)
			.setName("Create")
			.setDesc("Create a custom tracker.")
			.addButton((button) =>
				button
					.setIcon("plus")
					.onClick(async () => {
						new CustomTrackerModal(this.app, this.plugin).open()
					}));

		for (const customTracker of this.plugin.settings.customTrackers) {
			new Setting(containerEl)
				.setName(customTracker.name)
				.addButton((button) =>
					button
						.setIcon("trash")
						.setWarning()
						.onClick(async () => {
							this.plugin.settings.customTrackers = this.plugin.settings.customTrackers.filter((t) => t.name != customTracker.name)
							await this.plugin.saveSettings();
							this.plugin.app.workspace.trigger("daily-tracker:habits-updated");
							this.display();
						}));
		}
	}
}
