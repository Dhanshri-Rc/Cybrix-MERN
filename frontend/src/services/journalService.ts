import {rpc} from "@/lib/rpc";
export type { Journal } from "../../../backend/src/services/journalService";
export const addJournal: typeof import("../../../backend/src/services/journalService").addJournal = (...args: any[]) => rpc("journalService.addJournal",args) as any;
export const getJournals: typeof import("../../../backend/src/services/journalService").getJournals = (...args: any[]) => rpc("journalService.getJournals",args) as any;
export const updateJournal: typeof import("../../../backend/src/services/journalService").updateJournal = (...args: any[]) => rpc("journalService.updateJournal",args) as any;
export const deleteJournal: typeof import("../../../backend/src/services/journalService").deleteJournal = (...args: any[]) => rpc("journalService.deleteJournal",args) as any;
export const updateJournalStatus: typeof import("../../../backend/src/services/journalService").updateJournalStatus = (...args: any[]) => rpc("journalService.updateJournalStatus",args) as any;
