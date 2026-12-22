import {IconName, ItemView, WorkspaceLeaf} from "obsidian";
import {createRoot, Root} from "react-dom/client";
import ReactView from './view/ReactView';
import {StrictMode} from "react";
import DailyTracker from "../main";
import {Logs} from "../types";
import TrackingContext from "./TrackingContext";

export const TRACKING_VIEW = "tracking-views";

export default class TrackingView extends ItemView {
	plugin: DailyTracker;
	root: Root | null = null;
	statusBarItem : HTMLElement;
	statusBarPomodoro: HTMLElement;
	statusBarPomoSkip: HTMLElement;
	statusBarPomoPlay: HTMLElement;

	constructor(leaf: WorkspaceLeaf, plugin: DailyTracker) {
		super(leaf);
		this.plugin = plugin;
		this.statusBarItem = plugin.addStatusBarItem()
		this.statusBarPomoPlay = plugin.addStatusBarItem()
		this.statusBarPomodoro = plugin.addStatusBarItem()
		this.statusBarPomoSkip = plugin.addStatusBarItem()
	}

	getViewType(): string {
		return TRACKING_VIEW;
	}

	getDisplayText(): string {
		return "Tracking view";
	}

	getIcon(): IconName {
		return "calendar-1"
	}

	async handleSave(newLogs: Logs){
		this.plugin.settings.logs = newLogs;
		await this.plugin.saveSettings();
	}

	async refresh(){
		this.root?.unmount();
		await this.onOpen();
	}

	async onOpen() {
		this.root = createRoot(this.contentEl);
		this.root.render(
			<StrictMode>
				<TrackingContext plugin={this.plugin} app={this.app} saveLogs={(newLogs) => this.handleSave(newLogs)} statusBarItem={this.statusBarItem} refreshView={() => this.refresh()} statusBarPomodoro={this.statusBarPomodoro} statusBarPomoSkip={this.statusBarPomoSkip} statusBarPomoPlay={this.statusBarPomoPlay}>
					<ReactView />
				</TrackingContext>
			</StrictMode>
		);
	}

	async onClose() {
		this.statusBarItem.detach()
		this.statusBarPomodoro.detach()
		this.statusBarPomoSkip.detach()
		this.statusBarPomoPlay.detach()
		this.root?.unmount();
	}
}
