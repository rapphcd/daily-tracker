import {App, Modal} from "obsidian";
import DailyTracker from "../main";
import {createRoot, Root} from "react-dom/client";
import {StrictMode} from "react";
import CreateCustomTrackerForm from "./modals/CreateCustomTrackerForm";

export default class CustomTrackerModal extends Modal {
	plugin: DailyTracker;
	root: Root | null = null;

	constructor(app: App, plugin: DailyTracker) {
		super(app);
		this.plugin = plugin;
	}

	onOpen() {
		const {contentEl} = this;
		this.root = createRoot(contentEl);
		this.root.render(
			<StrictMode>
				<CreateCustomTrackerForm plugin={this.plugin}/>
			</StrictMode>
		);
	}

	onClose() {
		this.root?.unmount();
	}
}
