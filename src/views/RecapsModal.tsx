import {App, Modal} from "obsidian";
import DailyTracker from "../main";
import {createRoot, Root} from "react-dom/client";
import {StrictMode} from "react";
import Recaps from "./view/Recaps";

export default class RecapsModal extends Modal {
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
				<Recaps plugin={this.plugin}/>
			</StrictMode>
		);
	}

	onClose() {
		this.root?.unmount();
	}
}
