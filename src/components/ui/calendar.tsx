"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center mb-6",
        caption_label: "text-xl lg:text-2xl font-black uppercase tracking-[0.2em] font-mono text-cyber-cyan drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]",
        nav: "space-x-2 flex items-center",
        button_previous: cn(
          buttonVariants({ variant: "outline" }),
          "h-10 w-10 bg-transparent p-0 opacity-100 border-2 border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-black transition-all shadow-[0_0_10px_rgba(0,255,255,0.4)] absolute left-1"
        ),
        button_next: cn(
          buttonVariants({ variant: "outline" }),
          "h-10 w-10 bg-transparent p-0 opacity-100 border-2 border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-black transition-all shadow-[0_0_10px_rgba(0,255,255,0.4)] absolute right-1"
        ),
        month_grid: "w-full border-collapse space-y-1",
        weekdays: "flex",
        weekday: "text-cyber-cyan/60 rounded-md w-10 font-black text-[0.7rem] uppercase tracking-widest",
        week: "flex w-full mt-2",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-10 w-10 p-0 font-bold text-white hover:bg-cyber-cyan/40 hover:text-black transition-all relative group flex items-center justify-center rounded-none"
        ),
        selected: "bg-cyber-pink text-white border-4 border-black font-black scale-110 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-cyber-pink hover:text-white",
        today: "border-2 border-cyber-pink text-cyber-pink font-black",
        outside: "text-muted-foreground/30 opacity-50",
        disabled: "text-muted-foreground opacity-30",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className, ...props }) => {
          const Icon = orientation === "left" ? ChevronLeft : ChevronRight;
          return <Icon className={cn("h-6 w-6 text-cyber-cyan", className)} {...props} />;
        },
        DayButton: ({ day, modifiers, ...props }) => {
          if (!day?.date) return <span></span>;
          return (
            <button
              {...props}
              className={cn(
                "h-10 w-10 p-0 font-bold text-white transition-all relative group flex items-center justify-center rounded-none",
                props.className
              )}
            >
              <span className="relative z-10">{day.date.getDate()}</span>
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-cyber-cyan text-xl">
                ⊕
              </span>
            </button>
          )
        }
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
