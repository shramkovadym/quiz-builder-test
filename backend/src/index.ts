import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Проверочный роут
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Создание квиза
app.post('/quizzes', async (req, res) => {
  try {
    const { title, questions } = req.body;
    const quiz = await prisma.quiz.create({
      data: {
        title,
        questions: {
          create: questions.map((q: any) => ({
            text: q.text,
            type: q.type,
            options: {
              create: q.options ? q.options : [],
            },
          })),
        },
      },
      include: { questions: { include: { options: true } } },
    });
    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating quiz' });
  }
});

// Получение всех квизов
app.get('/quizzes', async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: { _count: { select: { questions: true } } },
    });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching quizzes' });
  }
});

// Получение одного квиза
app.get('/quizzes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await prisma.quiz.findUnique({
      where: { id: Number(id) },
      include: { questions: { include: { options: true } } },
    });
    if (!quiz) return res.status(404).json({ error: 'Not found' });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching quiz' });
  }
});

// Удаление квиза
app.delete('/quizzes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.quiz.delete({ where: { id: Number(id) } });
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting quiz' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
