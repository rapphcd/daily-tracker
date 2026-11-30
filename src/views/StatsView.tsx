import {IconName, ItemView, WorkspaceLeaf} from "obsidian";
import {createRoot, Root} from "react-dom/client";
import {StrictMode} from "react";
import DailyTracker from "../main";
import Statistics from "./view/Statistics";

export const STATISTICS_VIEW = "statistics-views";

export default class StatsView extends ItemView {
	plugin: DailyTracker;
	root: Root | null = null

	constructor(leaf: WorkspaceLeaf, plugin: DailyTracker) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType(): string {
		return STATISTICS_VIEW;
	}

	getDisplayText(): string {
		return "Statistics view";
	}

	getIcon(): IconName {
		return "chart-column"
	}

	async onOpen() {
		this.root = createRoot(this.contentEl);
		this.root.render(
			<StrictMode>
				<Statistics logs={this.plugin.settings.logs} archived={this.plugin.settings.archivedHabits}/>
			</StrictMode>
		);
	}

	async onClose() {
		this.root?.unmount();
	}
}
