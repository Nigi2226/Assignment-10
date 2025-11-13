import { getCollection } from './src/lib/mongo.js';

const JOBS_COLLECTION = 'jobs';

async function seedJobs() {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    await jobsCollection.deleteMany({});  // Clear existing

    const sampleJobs = [
      {
        title: 'Senior React Developer',
        postedBy: 'Tech Innovators Inc.',
        category: 'Web Development',
        summary: 'Seeking experienced React devs for dynamic UI projects. Remote work available.',
        coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500',
        userEmail: 'test@example.com',  // Use a registered user email
        location: 'Remote',
        postedAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'UI/UX Designer',
        postedBy: 'Design Studio LLC',
        category: 'UI/UX Design',
        summary: 'Create intuitive designs for mobile apps. Collaborate with product team.',
        coverImage: 'https://images.unsplash.com/photo-1559028005-4ebfb95d3b0b?w=500',
        userEmail: 'test@example.com',
        budget: 55000,
        location: 'New York',
        postedAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Digital Marketer',
        postedBy: 'Marketing Pros',
        category: 'Digital Marketing',
        summary: 'Drive SEO and social media campaigns for e-commerce brand.',
        coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500',
        userEmail: 'test@example.com',
        location: 'Los Angeles',
        postedAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await jobsCollection.insertMany(sampleJobs);
    console.log('3 sample jobs seeded!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedJobs();