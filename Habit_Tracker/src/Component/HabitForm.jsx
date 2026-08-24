import { useContext, useState } from "react";
import Button from "./Button";
import { HabitContext } from "../context/HabitContext";

export default function HabitForm() {
    const { addHabit } = useContext(HabitContext);
    const [habit, setHabit] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const value = habit.trim();
        if (!value) return;

        addHabit(value);
        setHabit("");
    };

    return (
        <form className="flex gap-2" onSubmit={handleSubmit}>
            <input
                type="text"
                value={habit}
                onChange={(e) => setHabit(e.target.value)}
                placeholder="New Habit..."
                className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 text-white outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-violet-500"
            />

            <Button
                type="submit"
                disabled={habit.trim() === ""}
                className="rounded-lg px-4 py-2 font-medium"
            >
                Add Habit
            </Button>
        </form>
    );
}