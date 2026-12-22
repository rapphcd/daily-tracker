import {
	EventRef,
	Plugin, WorkspaceLeaf,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	DailyTrackerSettings, SettingsTab
} from './settings';
import TrackingView, {TRACKING_VIEW} from "./views/TrackingView";
import StatsView, {STATISTICS_VIEW} from "./views/StatsView";
import {widgetPostProcessor} from "./views/widgetPostProcessor";

export default class DailyTracker extends Plugin {
	settings!: DailyTrackerSettings;
	habitUpdateEvent: EventRef | undefined;
	openViewElement: HTMLElement | undefined;

	async onload() {
		await this.loadSettings();

		this.openViewElement = this.addStatusBarItem();
		this.openViewElement.innerText = "Open daily tracker"
		this.openViewElement.addEventListener("click", () => void this.activateDailyView())

		this.registerView(
			TRACKING_VIEW,
			(leaf) => new TrackingView(leaf, this)
		);

		this.registerView(
			STATISTICS_VIEW,
			(leaf) => new StatsView(leaf, this)
		);

		this.addRibbonIcon('calendar-1', 'Daily tracker', async (_evt: MouseEvent) => {
			await this.activateDailyView();
		});
		this.addRibbonIcon('chart-column', 'Daily statistics', async (_evt: MouseEvent) => {
			await this.activateStatsView();
		});

		this.addCommand({
			id: 'show-statistics',
			name: 'Show statistics',
			callback: async () => {
				await this.activateStatsView();
			},
		});

		this.addCommand({
			id: 'open-tracking-view',
			name: 'Open tracking view',
			callback: async () => {
				await this.activateDailyView();
			},
		});

		this.registerMarkdownPostProcessor((el, ctx) => {
			widgetPostProcessor(el, ctx, this)
		});

		this.addSettingTab(new SettingsTab(this.app, this));
	}

	onunload() {
		if(this.habitUpdateEvent){
			this.app.workspace.offref(this.habitUpdateEvent)
		}
		this.openViewElement?.detach();
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<DailyTrackerSettings>,
		);
	}

	async saveSettings() {
		if(this.openViewElement){
			if(this.settings.openVienButton){
				this.openViewElement.innerText = "Open daily tracker"
			} else {
				this.openViewElement.empty()
			}
		}
		await this.saveData(this.settings);
	}

	async activateDailyView() {
		const { workspace } = this.app;

		let leaf: WorkspaceLeaf | null;
		const leaves = workspace.getLeavesOfType(TRACKING_VIEW);

		if(leaves.length > 0 && leaves[0] != undefined) {
			leaf = leaves[0];
		} else {
			leaf = workspace.getRightLeaf(false);
			if(leaf != null){
				await leaf.setViewState({ type: TRACKING_VIEW, active: true });
			}
		}

		if(leaf != null){
			await workspace.revealLeaf(leaf);
		}
	}

	async activateStatsView() {
		const { workspace } = this.app;

		let leaf: WorkspaceLeaf | null;
		const leaves = workspace.getLeavesOfType(STATISTICS_VIEW);

		if(leaves.length > 0 && leaves[0] != undefined) {
			leaf = leaves[0];
		} else {
			leaf = workspace.getRightLeaf(false);
			if(leaf != null){
				await leaf.setViewState({ type: STATISTICS_VIEW, active: true });
			}
		}

		if(leaf != null){
			await workspace.revealLeaf(leaf);
		}
	}
}
