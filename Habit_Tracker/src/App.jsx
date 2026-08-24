import Header from "./Component/Header";
import HabitForm from "./Component/HabitForm";
import HabitList from "./Component/HabitList";
import { useState } from "react";
import { addWeeks, eachDayOfInterval, endOfWeek, startOfWeek } from "date-fns";

export default function App() {

    const [weekOffset, setWeekOffset] = useState(0)

    const week = addWeeks(new Date(), weekOffset)
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(week, { weekStartsOn: 1 }),
        end: endOfWeek(week, { weekStartsOn: 1 }),
    })

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-4 p-4">
            <Header visibleDates={visibleDates}
                onPrev={() => setWeekOffset(o => o - 1)} 
                onNext={() => setWeekOffset(o => o + 1)}/>
            <HabitForm />
            <HabitList visibleDates={visibleDates} />
        </div>
    );
}