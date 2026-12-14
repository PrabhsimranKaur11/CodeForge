import * as React from "react";
import { Plus, Edit2, ChevronLeft, ChevronRight } from "lucide-react";
import { format, addMonths, subMonths, isSameDay, isToday, getDate, getDaysInMonth, startOfMonth, startOfWeek, addDays } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// --- TYPE DEFINITIONS ---
interface Day {
  date: Date;
  isToday: boolean;
  isSelected: boolean;
}

interface GlassCalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  className?: string;
  defaultMode?: "weekly" | "monthly";
}

// --- HELPER TO HIDE SCROLLBAR ---
const ScrollbarHide = () => (
  <style>{`
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
);

// --- MAIN COMPONENT ---
export const GlassCalendar = React.forwardRef<HTMLDivElement, GlassCalendarProps>(
  ({ className, selectedDate: propSelectedDate, onDateSelect, defaultMode = "monthly", ...props }, ref) => {
    const [currentMonth, setCurrentMonth] = React.useState(propSelectedDate || new Date());
    const [selectedDate, setSelectedDate] = React.useState(propSelectedDate || new Date());
    const [viewMode, setViewMode] = React.useState<"weekly" | "monthly">(defaultMode);

    // Generate all days for the current month
    const monthDays = React.useMemo(() => {
      const start = startOfMonth(currentMonth);
      const totalDays = getDaysInMonth(currentMonth);
      const days: Day[] = [];
      for (let i = 0; i < totalDays; i++) {
        const date = new Date(start.getFullYear(), start.getMonth(), i + 1);
        days.push({
          date,
          isToday: isToday(date),
          isSelected: isSameDay(date, selectedDate),
        });
      }
      return days;
    }, [currentMonth, selectedDate]);

    // Generate days for weekly view (current week centered around selectedDate)
    const weekDays = React.useMemo(() => {
      const start = startOfWeek(selectedDate, { weekStartsOn: 0 });
      const days: Day[] = [];
      for (let i = 0; i < 7; i++) {
        const date = addDays(start, i);
        days.push({
          date,
          isToday: isToday(date),
          isSelected: isSameDay(date, selectedDate),
        });
      }
      return days;
    }, [selectedDate]);

    // First day of month offset for grid
    const firstDayOfWeek = React.useMemo(() => {
      return startOfMonth(currentMonth).getDay();
    }, [currentMonth]);

    const handleDateClick = (date: Date) => {
      setSelectedDate(date);
      onDateSelect?.(date);
    };

    const handlePrevMonth = () => {
      setCurrentMonth(subMonths(currentMonth, 1));
    };

    const handleNextMonth = () => {
      setCurrentMonth(addMonths(currentMonth, 1));
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-[360px] rounded-3xl p-5 shadow-2xl overflow-hidden relative",
          "bg-white/70 dark:bg-[#1e242c]/75 backdrop-blur-2xl border border-white/80 dark:border-white/10",
          "text-slate-900 dark:text-white font-sans",
          className
        )}
        {...props}
      >
        <ScrollbarHide />
        {/* Subtle glass reflection highlight */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none border border-white/60 dark:border-white/10 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_1px_1px_1px_rgba(255,255,255,0.12)]" />

        {/* Header: Tabs (Weekly / Monthly) */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-1 rounded-xl bg-slate-200/70 dark:bg-black/30 p-1 border border-slate-300/40 dark:border-white/10">
            <button
              onClick={() => setViewMode("weekly")}
              className={cn(
                "rounded-lg px-3.5 py-1 text-xs font-bold transition-all cursor-pointer",
                viewMode === "weekly"
                  ? "bg-white text-slate-900 shadow-md dark:bg-white dark:text-black"
                  : "text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Weekly
            </button>
            <button
              onClick={() => setViewMode("monthly")}
              className={cn(
                "rounded-lg px-3.5 py-1 text-xs font-bold transition-all cursor-pointer",
                viewMode === "monthly"
                  ? "bg-white text-slate-900 shadow-md dark:bg-white dark:text-black"
                  : "text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Date Display and Navigation */}
        <div className="my-5 flex items-center justify-between relative z-10">
          <motion.p
            key={format(currentMonth, "MMMM")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {format(currentMonth, "MMMM")}
          </motion.p>
          <div className="flex items-center space-x-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-full text-slate-600 dark:text-white/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-full text-slate-600 dark:text-white/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Calendar View: Monthly Grid (Default) or Weekly */}
        {viewMode === "monthly" ? (
          <div className="space-y-1.5 select-none relative z-10">
            {/* Day Header Row */}
            <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-500 dark:text-white/50 pb-1 border-b border-slate-200/80 dark:border-white/10">
              {["S", "M", "T", "W", "T", "F", "S"].map((day, idx) => (
                <div key={idx}>{day}</div>
              ))}
            </div>

            {/* 7-Column Monthly Days Grid */}
            <div className="grid grid-cols-7 gap-1 text-xs pt-1">
              {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                <div key={`empty-${idx}`} className="h-8" />
              ))}
              {monthDays.map((day) => (
                <button
                  key={format(day.date, "yyyy-MM-dd")}
                  onClick={() => handleDateClick(day.date)}
                  className={cn(
                    "h-8 rounded-xl flex flex-col items-center justify-center relative transition-all duration-150 cursor-pointer text-xs font-semibold",
                    day.isSelected
                      ? "bg-gradient-to-br from-[#76ABAE] to-[#9ECDD0] text-[#222831] font-black shadow-md scale-105"
                      : cn(
                          "text-slate-800 dark:text-white/90 hover:bg-slate-200/60 dark:hover:bg-white/15",
                          day.isToday && "border border-[#76ABAE] text-[#76ABAE] dark:text-[#9ECDD0] font-bold"
                        )
                  )}
                >
                  <span>{getDate(day.date)}</span>
                  {day.isToday && !day.isSelected && (
                    <span className="w-1 h-1 rounded-full bg-[#76ABAE] mt-0.5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2 select-none relative z-10">
            <div className="grid grid-cols-7 text-center">
              {weekDays.map((d, i) => (
                <span key={i} className="text-xs font-bold text-slate-500 dark:text-white/50">
                  {format(d.date, "E").charAt(0)}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {weekDays.map((d, i) => (
                <button
                  key={i}
                  onClick={() => handleDateClick(d.date)}
                  className={cn(
                    "h-9 w-9 mx-auto rounded-full text-xs font-semibold flex flex-col items-center justify-center transition-all duration-200 relative cursor-pointer",
                    d.isSelected
                      ? "bg-gradient-to-br from-[#76ABAE] to-[#9ECDD0] text-[#222831] shadow-lg font-black scale-105"
                      : "text-slate-800 dark:text-white hover:bg-slate-200/60 dark:hover:bg-white/20"
                  )}
                >
                  {d.isToday && !d.isSelected && (
                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#76ABAE]" />
                  )}
                  <span>{getDate(d.date)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="mt-5 h-px bg-slate-200/80 dark:bg-white/15 relative z-10" />

        {/* Footer Actions */}
        <div className="mt-4 flex items-center justify-between space-x-3 relative z-10">
          <button className="flex items-center space-x-2 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white transition-colors cursor-pointer">
            <Edit2 className="h-3.5 w-3.5" />
            <span>Add a note...</span>
          </button>
          <button className="flex items-center space-x-1.5 rounded-xl bg-slate-900/10 hover:bg-slate-900/15 dark:bg-white/15 dark:hover:bg-white/25 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white shadow-xs transition-all cursor-pointer">
            <Plus className="h-3.5 w-3.5" />
            <span>New Event</span>
          </button>
        </div>
      </div>
    );
  }
);

GlassCalendar.displayName = "GlassCalendar";
export default GlassCalendar;
