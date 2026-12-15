import { rpc } from "@/lib/rpc";
export const addJournal = (...args) => rpc("journalService.addJournal", args);
export const getJournals = (...args) => rpc("journalService.getJournals", args);
export const updateJournal = (...args) => rpc("journalService.updateJournal", args);
export const deleteJournal = (...args) => rpc("journalService.deleteJournal", args);
export const updateJournalStatus = (...args) => rpc("journalService.updateJournalStatus", args);
