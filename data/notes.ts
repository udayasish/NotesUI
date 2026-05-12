export type Note = {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
};

export const notes: Note[] = [
  {
    id: "1",
    title: "Meeting Notes",
    content:
      "Discussed Q2 goals and team restructuring. Need to follow up on the marketing campaign and budget allocation.",
    timestamp: new Date(2026, 4, 10, 9, 30),
  },
  {
    id: "2",
    title: "Shopping List",
    content:
      "Milk, eggs, bread, coffee beans, fresh vegetables, chicken breast, pasta, tomato sauce",
    timestamp: new Date(2026, 4, 9, 14, 15),
  },
  {
    id: "3",
    title: "Project Ideas",
    content:
      "Mobile app for tracking daily habits, AI-powered recipe generator, minimalist todo app with voice notes",
    timestamp: new Date(2026, 4, 8, 16, 45),
  },
  {
    id: "4",
    title: "Book Recommendations",
    content:
      "Atomic Habits, The Design of Everyday Things, Thinking Fast and Slow, Deep Work",
    timestamp: new Date(2026, 4, 7, 11, 20),
  },
  {
    id: "5",
    title: "Travel Planning",
    content:
      "Tokyo trip next month — book flights, reserve hotel in Shibuya, visit TeamLab Borderless, try authentic ramen",
    timestamp: new Date(2026, 4, 6, 19, 0),
  },
  {
    id: "6",
    title: "Workout Routine",
    content:
      "Monday: Upper body, Tuesday: Cardio, Wednesday: Legs, Thursday: Core, Friday: Full body, Weekend: Rest or yoga",
    timestamp: new Date(2026, 4, 5, 7, 30),
  },
  {
    id: "7",
    title: "Recipe: Pasta Carbonara",
    content:
      "Ingredients: spaghetti, eggs, pecorino cheese, guanciale, black pepper. Cook pasta al dente, crisp guanciale, mix with egg mixture.",
    timestamp: new Date(2026, 4, 4, 18, 10),
  },
  {
    id: "8",
    title: "Learning Goals 2026",
    content:
      "Master TypeScript, learn React Native, study system design, improve public speaking skills, read 24 books.",
    timestamp: new Date(2026, 4, 3, 21, 45),
  },
  {
    id: "9",
    title: "Weekend Plans",
    content:
      "Hike Sunday morning, brunch with Priya, finish reading the new novel, tidy up the apartment.",
    timestamp: new Date(2026, 4, 2, 8, 5),
  },
  {
    id: "10",
    title: "App Inspiration",
    content:
      "Liked the spacing on Things 3, the typography on Bear, and the clean cards in Apple Notes — borrow what works.",
    timestamp: new Date(2026, 4, 1, 22, 30),
  },
];
