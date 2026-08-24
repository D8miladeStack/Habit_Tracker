import { useHabit } from "../context/useHabit";
import HabitItem from "./HabitItem";

export default function HabitList({ visibleDates}) {
    const { habits } = useHabit();

    if (habits.length === 0) {
        return (
            <p className="py-12 text-center text-zinc-500">
                No habits yet. Add one above to get started!
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {habits.map((habit) => (
                <HabitItem
                    key={habit.id}
                    habit={habit}
                    visibleDates={visibleDates}
                />
            ))}
        </div>
    );
}