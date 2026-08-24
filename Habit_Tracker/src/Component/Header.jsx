import { useHabit } from "../context/useHabit"
import { format, isToday } from "date-fns"
import Button from "./Button"


export default function Header({ visibleDates, onPrev, onNext }) {

    const { habits } = useHabit()

    const doneToday = habits.filter(h => h.completions?.some(c => isToday(c))).length


    const startDate = visibleDates?.[0] ?? new Date()
    const endDate = visibleDates?.[visibleDates.length - 1] ?? new Date()
    const dateRange = `${format(startDate, "MMM dd")} - ${format(endDate, "MMM dd")}`
    return (

        <header className="flex items-center justify-between px-4">

            <div className="flex flex-col gap-1" >
                <h1 className="text-3xl font-bold">Habit Tracker</h1>
                <span className="text-zinc-400 text-sm">{doneToday}/ {
                    habits.length}</span>
            </div>

            <div className="flex flex-col gap-1 items-end">
                <span className="text-zinc-500 text-sm">{dateRange}</span>
                <div className="flex items-center gap-3">
                    <Button onClick={onPrev}>Prev</Button>
                    <Button
                        onClick={onNext}
                        disabled={visibleDates.some(d => isToday(d))}
                    >Next</Button>
                </div>
            </div>

        </header>
    )
}