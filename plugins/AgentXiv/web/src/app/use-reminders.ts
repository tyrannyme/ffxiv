import type { Reminder } from "@/lib/reminders";
import { liveList } from "./live-list";

const reminders = liveList<Reminder>("reminders");

export const refreshReminders = reminders.refresh;
export const useReminders = reminders.use;
export const useFreshReminders = reminders.useFresh;
export const dropReminder = (id: string) => reminders.change("DELETE", `/${id}`);
