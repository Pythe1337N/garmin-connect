export interface ICalendarItem {
    id: number;
    groupId: number | null;
    trainingPlanId: number | null;
    itemType: 'workout' | 'event' | 'activity' | 'note';
    activityTypeId: number | null;
    wellnessActivityTypeId: number | null;
    title: string;
    date: string;
    duration: number | null;
    distance: number | null;
    calories: number | null;
    floorsClimbed: number | null;
    avgRespirationRate: number | null;
    unitOfPoolLength: string | null;
    isAutoCalcCalories: boolean;
    isDecoupled: boolean;
    isParent: boolean;
    isRecurring: boolean;
    isReiterate: boolean;
    isSuggested: boolean;
    completionTarget: {
        value: number;
        unit: string;
    } | null;
    autoCalcCalories: boolean;
    protectedWorkoutSchedule: boolean;
}

export interface ICalendarMonth {
    startDayOfMonth: number;
    numOfDaysInMonth: number;
    numOfDaysInPrevMonth: number;
    month: number;
    year: number;
    calendarItems: ICalendarItem[];
}
