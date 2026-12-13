import {App, Modal} from "obsidian";
import DailyTracker from "../main";
import {createRoot, Root} from "react-dom/client";
import {StrictMode} from "react";
import CreateHabitForm from "./modals/CreateHabitForm";

export default class HabitCreationModal extends Modal {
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
				<CreateHabitForm plugin={this.plugin} modal={this}/>
			</StrictMode>
		);
	}

	onClose() {
		this.plugin.app.workspace.trigger("daily-tracker:habits-updated");
		this.root?.unmount();
	}
}
