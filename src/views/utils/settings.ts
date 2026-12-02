export function exportFile(
	filename: string,
	content: string,
	type: string = "text/plain"
) {
	const blob = new Blob([content], { type });
	const url = URL.createObjectURL(blob);

	const link = activeDocument.createElement("a");
	link.href = url;
	link.download = filename;

	activeDocument.body.appendChild(link);
	link.click();
	link.remove();

	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
