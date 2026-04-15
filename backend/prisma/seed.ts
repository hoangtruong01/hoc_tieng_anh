import { PrismaClient, Role, Level, QuizType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Users ────────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const userPassword = await bcrypt.hash('User@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'Admin',
      role: Role.ADMIN,
    },
  });

  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      password: userPassword,
      name: 'John Doe',
      role: Role.USER,
    },
  });

  console.log('✅ Users created:', admin.email, user1.email);

  // ── Courses ───────────────────────────────────────────────────────────────
  const course1 = await prisma.course.upsert({
    where: { id: 'course-beginner-01' },
    update: {},
    create: {
      id: 'course-beginner-01',
      title: 'English for Beginners',
      description: 'Start your English journey with basic vocabulary and grammar.',
      level: Level.BEGINNER,
      isPublished: true,
      order: 1,
    },
  });

  const course2 = await prisma.course.upsert({
    where: { id: 'course-intermediate-01' },
    update: {},
    create: {
      id: 'course-intermediate-01',
      title: 'Intermediate English',
      description: 'Expand your vocabulary and improve your grammar skills.',
      level: Level.INTERMEDIATE,
      isPublished: true,
      order: 2,
    },
  });

  console.log('✅ Courses created:', course1.title, course2.title);

  // ── Lessons ───────────────────────────────────────────────────────────────
  const lesson1 = await prisma.lesson.upsert({
    where: { id: 'lesson-01' },
    update: {},
    create: {
      id: 'lesson-01',
      courseId: course1.id,
      title: 'Greetings & Introductions',
      content: `# Greetings & Introductions\n\nLearn how to greet people and introduce yourself in English.\n\n## Common Greetings\n- Hello / Hi\n- Good morning / afternoon / evening\n- How are you?\n\n## Introductions\n- My name is...\n- Nice to meet you!\n- I'm from Vietnam.`,
      duration: 15,
      order: 1,
      isPublished: true,
    },
  });

  const lesson2 = await prisma.lesson.upsert({
    where: { id: 'lesson-02' },
    update: {},
    create: {
      id: 'lesson-02',
      courseId: course1.id,
      title: 'Numbers & Counting',
      content: `# Numbers & Counting\n\nLearn numbers from 1 to 100 in English.\n\n## Basic Numbers\n- One, Two, Three...\n- Ten, Twenty, Thirty...\n- One hundred`,
      duration: 20,
      order: 2,
      isPublished: true,
    },
  });

  const lesson3 = await prisma.lesson.upsert({
    where: { id: 'lesson-03' },
    update: {},
    create: {
      id: 'lesson-03',
      courseId: course2.id,
      title: 'Business English Basics',
      content: `# Business English Basics\n\nLearn essential vocabulary for professional settings.\n\n## Key Terms\n- Meeting, Presentation, Report\n- Deadline, Budget, Strategy\n- Colleague, Manager, Client`,
      duration: 30,
      order: 1,
      isPublished: true,
    },
  });

  console.log('✅ Lessons created');

  // ── Vocabularies ──────────────────────────────────────────────────────────
  await prisma.vocabulary.createMany({
    skipDuplicates: true,
    data: [
      { id: 'vocab-01', lessonId: lesson1.id, word: 'Hello', pronunciation: '/həˈloʊ/', meaning: 'Xin chào', example: 'Hello, how are you?' },
      { id: 'vocab-02', lessonId: lesson1.id, word: 'Goodbye', pronunciation: '/ɡʊdˈbaɪ/', meaning: 'Tạm biệt', example: 'Goodbye, see you tomorrow!' },
      { id: 'vocab-03', lessonId: lesson1.id, word: 'Please', pronunciation: '/pliːz/', meaning: 'Xin vui lòng', example: 'Please help me.' },
      { id: 'vocab-04', lessonId: lesson1.id, word: 'Thank you', pronunciation: '/θæŋk juː/', meaning: 'Cảm ơn', example: 'Thank you for your help.' },
      { id: 'vocab-05', lessonId: lesson1.id, word: 'Sorry', pronunciation: '/ˈsɒri/', meaning: 'Xin lỗi', example: 'Sorry, I am late.' },
      { id: 'vocab-06', lessonId: lesson2.id, word: 'One', pronunciation: '/wʌn/', meaning: 'Một', example: 'I have one apple.' },
      { id: 'vocab-07', lessonId: lesson2.id, word: 'Two', pronunciation: '/tuː/', meaning: 'Hai', example: 'There are two cats.' },
      { id: 'vocab-08', lessonId: lesson3.id, word: 'Meeting', pronunciation: '/ˈmiːtɪŋ/', meaning: 'Cuộc họp', example: 'We have a meeting at 9 AM.' },
      { id: 'vocab-09', lessonId: lesson3.id, word: 'Deadline', pronunciation: '/ˈdedlaɪn/', meaning: 'Hạn chót', example: 'The deadline is Friday.' },
      { id: 'vocab-10', lessonId: lesson3.id, word: 'Report', pronunciation: '/rɪˈpɔːrt/', meaning: 'Báo cáo', example: 'Please submit the report.' },
    ],
  });

  console.log('✅ Vocabularies created');

  // ── Quizzes ───────────────────────────────────────────────────────────────
  await prisma.quiz.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'quiz-01',
        lessonId: lesson1.id,
        question: 'What does "Hello" mean in Vietnamese?',
        type: QuizType.MULTIPLE_CHOICE,
        options: ['Tạm biệt', 'Xin chào', 'Cảm ơn', 'Xin lỗi'],
        answer: 'Xin chào',
        explain: '"Hello" means "Xin chào" in Vietnamese.',
        order: 1,
      },
      {
        id: 'quiz-02',
        lessonId: lesson1.id,
        question: '"Thank you" means "Cảm ơn" in Vietnamese.',
        type: QuizType.TRUE_FALSE,
        options: ['True', 'False'],
        answer: 'True',
        explain: 'Correct! "Thank you" means "Cảm ơn".',
        order: 2,
      },
      {
        id: 'quiz-03',
        lessonId: lesson1.id,
        question: 'Fill in the blank: "_____, how are you?"',
        type: QuizType.FILL_IN_BLANK,
        options: ['Hello', 'Goodbye', 'Sorry', 'Please'],
        answer: 'Hello',
        explain: 'The correct greeting is "Hello, how are you?"',
        order: 3,
      },
      {
        id: 'quiz-04',
        lessonId: lesson2.id,
        question: 'How do you say "Hai" in English?',
        type: QuizType.MULTIPLE_CHOICE,
        options: ['One', 'Two', 'Three', 'Four'],
        answer: 'Two',
        explain: '"Two" means "Hai" in Vietnamese.',
        order: 1,
      },
      {
        id: 'quiz-05',
        lessonId: lesson3.id,
        question: 'What does "Deadline" mean?',
        type: QuizType.MULTIPLE_CHOICE,
        options: ['Cuộc họp', 'Hạn chót', 'Báo cáo', 'Chiến lược'],
        answer: 'Hạn chót',
        explain: '"Deadline" means "Hạn chót" - the last time to finish something.',
        order: 1,
      },
    ],
  });

  console.log('✅ Quizzes created');

  // ── Progress ──────────────────────────────────────────────────────────────
  await prisma.progress.upsert({
    where: { userId_courseId_lessonId: { userId: user1.id, courseId: course1.id, lessonId: lesson1.id } },
    update: {},
    create: {
      userId: user1.id,
      courseId: course1.id,
      lessonId: lesson1.id,
      isCompleted: true,
      score: 100,
      completedAt: new Date(),
    },
  });

  console.log('✅ Progress seeded');
  console.log('\n🎉 Seeding complete!\n');
  console.log('   Admin : admin@example.com / Admin@123');
  console.log('   User  : john@example.com  / User@123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
