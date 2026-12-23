/**
 * Defines the educational material associated
 * with each daily roadmap task.
 * 
 * - Καθορίζει τους τύπους και τα πεδία των ημερήσιων εκπαιδευτικών JSON.
* Συνδέει το εκπαιδευτικό υλικό με το αντίστοιχο task μέσω του taskId.
* Εξασφαλίζει κοινή δομή δεδομένων μεταξύ του Learning Planner και του AI Guru Workspace.
* Αρχιτεκτονικός ρόλος: Data Model — αποτελεί το συμβόλαιο δεδομένων του εκπαιδευτικού υλικού της εφαρμογής.
 */

export interface StudyReference {
    title: string
    section: string
}

export interface StudyGuide {
    objective: string
    references: StudyReference[]
    concepts: string[]
}

export interface TaskLearningMaterial {
    taskId: string
    studyGuide: StudyGuide
    theory: string
    examples: string
    exercises: string
    solutions: string
}

export interface DailyLearningMaterial {
    date: string
    tasks: TaskLearningMaterial[]
}