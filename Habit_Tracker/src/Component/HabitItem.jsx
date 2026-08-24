import { useContext } from "react";
import Button from "./Button";
import { HabitContext } from "../context/HabitContext";
import { endOfWeek, startOfWeek, eachDayOfInterval, format, isFuture, isSameDay, subDays } from "date-fns";

export default function HabitItem({ habit, visibleDates }) {
    const { deleteHabit, toggleHabit } = useContext(HabitContext);

    const dates = visibleDates ?? eachDayOfInterval({
        start: startOfWeek(new Date(), { weekStartsOn: 1 }),
        end: endOfWeek(new Date(), { weekStartsOn: 1 }),
    });

    const streak = getStreak(habit.completions)

    return (
        <div className=" rounded-xl bg-zinc-800 p-4 flex
        flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                    <span className="font-medium">{habit.name}</span>
                    {streak !== 0 && (
                        <span className="text-sm text-amber-400">🔥 {streak} </span>
                    )}
                </div>
                <Button
                    onClick={() => deleteHabit(habit.id)}
                    variant="ghost-destructive"
                    className="text-sm">Delete</Button>
            </div>
            <div className="flex gap-1.5">
                {dates.map(date => (
                    <Button className="flex flex-1 flex-col items-center 
                     gap-0.5 rounded-lg text-xs"

                        key={date.toString()}
                        disabled={isFuture(date)}
                        onClick={() => toggleHabit(habit.id, date)}

                        variant={habit.completions.some(currentDate => isSameDay(currentDate, date)) ?
                            "primary"
                            : "secondary"
                        }
                    >
                        <span className="font-medium">{format(date, "EEE")}</span>
                        <span>{format(date, "d")}</span>
                    </Button>
                ))}
            </div>
        </div>
    );
}

function getStreak(completions = []) {
    let streak = 0
    let date = new Date()

    while (completions.some(currentDate => isSameDay(currentDate, date))) {
        streak++
        date = subDays(date, 1)
    }
    return streak
}