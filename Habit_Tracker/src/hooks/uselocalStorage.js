import { useEffect, useState } from "react";

function reviveDates(key, value) {
    if (typeof value === "string") {
        const isoDate = new Date(value);
        if (!Number.isNaN(isoDate.getTime()) && value.endsWith("Z")) {
            return isoDate;
        }
    }

    return value;
}

function normalizeHabits(value) {
    if (!Array.isArray(value)) return value;

    return value.map((habit) => ({
        ...habit,
        completions: (habit.completions ?? []).map((date) =>
            date instanceof Date ? date : new Date(date)
        ),
    }));
}

export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = localStorage.getItem(key);
            if (item === null) return initialValue;

            return normalizeHabits(JSON.parse(item, reviveDates));
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error(error);
        }
    }, [key, storedValue]);

    const setValue = (value) => {
        try {
            const valueToStore =
                value instanceof Function ? value(storedValue) : value;
            const normalizedValue = normalizeHabits(valueToStore);

            setStoredValue(normalizedValue);
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue];
}