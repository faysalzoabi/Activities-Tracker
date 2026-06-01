import { isSameDay } from "date-fns";
// import { useState } from "react";
import { HabitContext, type Habit } from "./useHabits";
import { useLocalStorage } from "../hooks/useLocalStorage";

type HabitProviderProps = {
	children: React.ReactNode;
};

export function HabitProvider({ children }: HabitProviderProps) {
	const [habits, setHabits] = useLocalStorage<Habit[]>("Habits", []);

	function addHabit(name: string) {
		setHabits((habits) => [
			...habits,
			{ id: crypto.randomUUID(), name, completion: [] },
		]);
	}

	function deleteHabit(id: string) {
		setHabits((habits) => habits.filter((h) => h.id !== id));
	}

	function toggleHabit(id: string, date: Date) {
		setHabits((curr) =>
			curr.map((h) => {
				if (h.id !== id) return h;

				const alreadyDone = h.completion.some((d) => isSameDay(d, date));
				const completion = alreadyDone
					? h.completion.filter((c) => !isSameDay(c, date))
					: [...h.completion, date];

				return { ...h, completion };
			}),
		);
	}

	return (
		<HabitContext value={{ habits, addHabit, deleteHabit, toggleHabit }}>
			{children}
		</HabitContext>
	);
}
