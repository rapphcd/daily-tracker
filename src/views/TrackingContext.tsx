import {
	createContext, Dispatch, ReactNode, SetStateAction,
	useContext, useEffect, useRef, useState,
} from "react";
import DailyTracker from "../main";
import {DailyLog, Logs, Pomodoro} from "../types";
import {App, setIcon} from "obsidian";
import {buildHabits, buildTrackers, defaultLog, getProgressValues, secondsToMinutes} from "./utils/logs";
import {normalizedHabits} from "./utils/settings";
import focus from "../sounds/focus.mp3";
import long from "../sounds/long.mp3";
import short from "../sounds/short.mp3";

interface TrackingContextType {
	plugin: DailyTracker,
	saveLogs: (newLogs : Logs) => void,
	selectedLog: DailyLog | undefined,
	selectedDate: string,
	logs: Logs,
	setLogs: Dispatch<SetStateAction<Logs>>,
	saveTodayLog: (today: DailyLog) => void,
	setActiveLog: (date: string, creat: boolean) => void,
	app: App,
	refreshView: () => Promise<void>,
	pomodoro: Pomodoro,
	handlePomodoroClick: () => void,
	handlePomodoroSkipClick: () => void
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

interface Props {
	children: ReactNode,
	plugin: DailyTracker,
	saveLogs: (newLogs : Logs) => Promise<void>,
	app: App,
	statusBarItem: HTMLElement,
	statusBarPomodoro: HTMLElement,
	statusBarPomoSkip: HTMLElement,
	refreshView: () => Promise<void>,
	statusBarPomoPlay: HTMLElement
}

function TrackingProvider({children, plugin, saveLogs, app, statusBarItem, statusBarPomodoro, statusBarPomoSkip, statusBarPomoPlay, refreshView}: Props) {
	const [logs, setLogs] = useState<Logs>(plugin.settings.logs);
	const [todayDate, setTodayDate] = useState(new Date().toLocaleDateString("fr-CA"));
	const [selectedDate, setSelectedDate] = useState(new Date().toLocaleDateString("fr-CA"));
	const [pomodoro, setPomodoro] = useState<Pomodoro>({ status: null, timeLeft: 0, paused: false, long_pause_in: 4, interval: 0});
	const pomodoroRef = useRef(pomodoro);
	const [habitCommands, setHabitCommands] = useState<string[]>([]);
	const saveTimeoutRef = useRef<number | null>(null);

	const selectedLog = logs[selectedDate];

	const saveLog = (log: DailyLog) => {
		setLogs((prev) => ({...prev, [log.date]: { ...log }}));
	};

	const updateHabitsCommand = () => {
		for(const id of habitCommands){
			plugin.removeCommand(id);
		}

		const habitsCom = [];

		for (const habit of normalizedHabits(plugin.settings.habits)) {
			if (plugin.settings.archivedHabits.includes(habit.name)) continue;

			const id = `complete-habit-${habit.name.trim()}`;

			plugin.addCommand({
				id,
				name: `Complete habit: ${habit.name}`,
				callback: () => {
					const date = new Date().toLocaleDateString("fr-CA");

					setLogs((prev) => {
						const todayLog = prev[date];

						if (!todayLog || todayLog.habits[habit.name] === undefined) {
							return prev;
						}

						return {
							...prev,
							[date]: {
								...todayLog,
								habits: {
									...todayLog.habits,
									[habit.name]: { ...habit, completed: true }
								}
							}
						};
					});
				}
			});

			habitsCom.push(id);
		}

		setHabitCommands(habitsCom)
	}

	const updatePomodoroCommands = () => {
		const name1 = pomodoro.status == null ? "Start" : (pomodoro.paused ? "Play" : "Pause")
		const name2 = pomodoro.status == null || pomodoro.paused ? "Stop" : "Skip"

		const command1 = { id: "daily-tracker-pomodoro-main", name: `${name1} pomodoro`};
		const command2 = { id: "daily-tracker-pomodoro-skip", name: `${name2} pomodoro`};

		plugin.removeCommand(command1.id);
		plugin.removeCommand(command2.id);

		plugin.addCommand({...command1, callback: () => {handlePomodoroClick()}});
		plugin.addCommand({...command2, callback: () => {handlePomodoroSkipClick()}});
	}

	const setActiveLog = (date: string, create: boolean) => {
		if (!logs[date]) {
			if(!create) return;
			if(new Date(date) > new Date(todayDate)) return;

			const habits = buildHabits(plugin.settings.habits, plugin.settings.archivedHabits, {}, date, plugin);
			const trackers = buildTrackers([...plugin.settings.customTrackers], [], date, plugin);

			const newLog : DailyLog = defaultLog(date, habits, [...trackers]);
			setLogs(prev => ({...prev, [date]: newLog}));
		}
		setSelectedDate(date);
	}

	const playPomodoroSound = (src: string) => {
		if(!plugin.settings.pomodoro.sounds) return;
		const sound = new Audio(src);
		sound.volume = 0.15;
		sound.play().catch(() => {});

		const stop = () => {
			sound.pause();
			sound.src = "";
		}

		sound.addEventListener("ended", stop, { once: true });
		sound.addEventListener("error", stop, { once: true });

	}

	const handlePomodoroInterval = () => {
		if(pomodoroRef.current.paused) return;
		setPomodoro((p) => {
			if(p.paused) return p;

			if(p.timeLeft == 0){
				if(p.status == "short_pause" || p.status == "long_pause"){
					playPomodoroSound(focus);
					statusBarPomodoro.innerText = `${secondsToMinutes(plugin.settings.pomodoro.focus)}`;
					return {...p, status: "focus", long_pause_in: p.long_pause_in-1, timeLeft: plugin.settings.pomodoro.focus}
				} else {
					if(p.long_pause_in == 0){
						playPomodoroSound(long);
						statusBarPomodoro.innerText = `${secondsToMinutes(plugin.settings.pomodoro.long_pause)}`;
						return {...p, status: "long_pause", long_pause_in: 4, timeLeft: plugin.settings.pomodoro.long_pause}
					}
					playPomodoroSound(short);
					statusBarPomodoro.innerText = `${secondsToMinutes(plugin.settings.pomodoro.short_pause)}`;
					return {...p, status: "short_pause", timeLeft: plugin.settings.pomodoro.short_pause}
				}
			}

			setIcon(statusBarPomoPlay, "pause")
			statusBarPomodoro.innerText = `${secondsToMinutes(p.timeLeft -1)}`;

			return {...p, timeLeft: p.timeLeft-1}
		});
	}

	const startPomodoro = () => {
		if(pomodoroRef.current.status != null) return;

		const pomo : Pomodoro = {
			status: "focus",
			timeLeft: plugin.settings.pomodoro.focus,
			paused: false,
			long_pause_in: 3,
			interval: window.setInterval(() => {
				handlePomodoroInterval();
			}, 1000)
		}

		playPomodoroSound(focus);

		setIcon(statusBarPomoPlay, "pause")
		statusBarPomodoro.innerText = `${secondsToMinutes(plugin.settings.pomodoro.focus)}`
		setPomodoro(pomo);
	}

	const handlePomodoroClick = () => {
		if(pomodoroRef.current.status == null){
			setIcon(statusBarPomoSkip, "skip-forward")
			return startPomodoro();
		}
		setIcon(statusBarPomoSkip, pomodoroRef.current.paused ? "skip-forward" : "square")
		setPomodoro((p) => ({...p, paused: !p.paused}))
		setIcon(statusBarPomoPlay, "play")
		statusBarPomodoro.innerText = `${secondsToMinutes(pomodoroRef.current.timeLeft)}`
	}

	const stopPomodoro = () => {
		setPomodoro((p) => {
			window.clearInterval(p.interval)
			return { status: null, timeLeft: 0, paused: false, long_pause_in: 4, interval: 0}
		});
		statusBarPomodoro.innerText = "Start pomodoro";
		statusBarPomoSkip.innerText = ""
		statusBarPomoPlay.innerText = ""
	}

	const handlePomodoroSkipClick = () => {
		if(pomodoroRef.current.status == null) return;

		if(pomodoroRef.current.paused){
			stopPomodoro()
		} else {
			setPomodoro((p) => ({...p, timeLeft: 0}));
		}
	}

	useEffect(() => {
		pomodoroRef.current = pomodoro;
		updatePomodoroCommands();
	}, [pomodoro])

	useEffect(() => {
		const handleHabitsChange = () => {
			updateHabitsCommand();
			setLogs(prev => {
				const newLogs = { ...prev };
				const log = newLogs[todayDate];
				const habits = buildHabits(plugin.settings.habits, plugin.settings.archivedHabits, log?.habits, log?.date, plugin);
				const trackers = buildTrackers([...plugin.settings.customTrackers], log?.customTrackers, log?.date, plugin);

				if (!log) {
					return {...newLogs, [todayDate]: defaultLog(todayDate, habits, [...trackers])}
				}

				return {...newLogs, [todayDate]: {...log, habits: habits, customTrackers: trackers}}
			});
		};

		handleHabitsChange();

		const eventRef = app.workspace.on("daily-tracker:habits-updated", handleHabitsChange);
		return () => {
			app.workspace.offref(eventRef);
		};
	}, [app.workspace, plugin, todayDate, todayDate]);

	useEffect(() => {
		if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);

		if(selectedLog != undefined){
			const [value, max] = getProgressValues(selectedLog, plugin);

			statusBarItem.empty()

			if(max == 0) return;

			statusBarItem.createEl("progress", {
				attr: {
					value: value,
					max: max
				}
			});
		}
		saveTimeoutRef.current = window.setTimeout(() => {
			saveLogs(logs).catch(() => {});
		}, 200);

		return () => {
			if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);
		};
	}, [logs, saveLogs]);

	useEffect(() => {
		let dayChangeTimeout : number;
		const setupDayChange = () => {
			const now = new Date();
			const midnight = new Date(
				now.getFullYear(),
				now.getMonth(),
				now.getDate() +1,
				0,
				0,
				0,
				0
			);

			const msToSwitch = midnight.getTime() - now.getTime();

			dayChangeTimeout = window.setTimeout(() => {
				handleDayChange();
				setupDayChange();
			}, msToSwitch);
		};

		const handleDayChange = () => {
			const today = new Date().toLocaleDateString("fr-CA");
			setTodayDate(today);
			setSelectedDate(today);
		};

		statusBarPomodoro.innerText = "Start pomodoro"
		statusBarPomodoro.addEventListener("click", handlePomodoroClick);
		statusBarPomoPlay.addEventListener("click", handlePomodoroClick);

		statusBarPomoSkip.addEventListener("click", handlePomodoroSkipClick);

		setupDayChange();
		updatePomodoroCommands();

		return () => {
			window.clearTimeout(dayChangeTimeout);
			statusBarPomodoro.removeEventListener('click', handlePomodoroClick);
			statusBarPomoSkip.removeEventListener("click", handlePomodoroSkipClick);
			statusBarPomoPlay.removeEventListener("click", handlePomodoroClick);
		};
	}, []);

	const value = {
		plugin,
		saveLogs,
		selectedLog,
		selectedDate,
		logs,
		setLogs,
		saveTodayLog: saveLog,
		setActiveLog,
		app,
		refreshView,
		pomodoro,
		handlePomodoroClick,
		handlePomodoroSkipClick
	};

	return (
		<TrackingContext.Provider value={value}>{children}</TrackingContext.Provider>
	);
}

export function useTracking() {
	const context = useContext(TrackingContext);
	if (!context) {
		throw new Error("No TrackingContext");
	}
	return context;
}

export default TrackingProvider;
