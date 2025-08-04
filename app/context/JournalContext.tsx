import { createContext, useState, useContext} from "react";
import { JournalEntry, JournalContextType } from "../types/loop";

const journalContext = createContext<JournalContextType | undefined>(undefined);

export const JournalProvider = ({ children}: {Children: ReactNode}) => {
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);

    const addReflection = (slug: string, text: string) => {
        setEntries(prev =>
            prev.map(entry => 
                entry.slug === slug ? {...entry, reflections: text} : entry
            )
        )
    }
    const removeReflection = (slug: string, text: string) => {
        setEntries(prev =>)
    }

    return (
        <journalContext.Provider value={{ entries, currentEntry, setCurrentEntry, addReflection}}>
            {children}
        </journalContext.Provider>
    )
}

export const useJournal = () => {
    const ctx = useContext(journalContext)
    if (!ctx) throw new Error("must be used within JournalProvder")
        return ctx
}