export type QuestionCardData = {
  id: string;
  slug: string;
  title: string;
  description: string;
  topic: { slug: string; title: string };
  author: { username: string };
  createdAt: string;
  likes: number;
  answers: number;
  views: number;
  tags: string[];
};
