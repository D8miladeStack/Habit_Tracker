import { useLocalStorage } from "../hooks/uselocalStorage";
import { HabitContext } from "./HabitContext";

export default function HabitProvider({ children }) {
    const [habits, setHabits] = useLocalStorage("habits", []);

    const addHabit = (name) => {
        setHabits((prev) => [
            ...(Array.isArray(prev) ? prev : []),
            { id: Date.now(), name, completions: [] }
        ]);
    };

    const deleteHabit = (id) => {
        setHabits((prev) => (Array.isArray(prev) ? prev.filter((habit) => habit.id !== id) : []));
    };

    const toggleHabit = (habitId, date) => {
        setHabits((prev) =>
            (Array.isArray(prev) ? prev : []).map((habit) => {
                if (habit.id !== habitId) return habit;

                const completions = Array.isArray(habit.completions) ? habit.completions : [];
                const exists = completions.some(
                    (d) => new Date(d).toDateString() === new Date(date).toDateString()
                );

                return {
                    ...habit,
                    completions: exists
                        ? completions.filter(
                              (d) => new Date(d).toDateString() !== new Date(date).toDateString()
                          )
                        : [...completions, new Date(date)],
                };
            })
        );
    };

    return (
        <HabitContext.Provider value={{ habits, addHabit, deleteHabit, toggleHabit }}>
            {children}
        </HabitContext.Provider>
    );
}