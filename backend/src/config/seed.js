require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Asset = require('../models/Asset');
const Issue = require('../models/Issue');

const ASSETS = [
  { name:'Main Street Bridge', type:'Bridge', zone:'A1', condition:'Critical',
    location:{ type:'Point', coordinates:[-74.006, 40.7128] },
    lastMaintenance: new Date('2023-06-12'), department:'Infrastructure', age:45 },
  { name:'Oak Ave Streetlights', type:'Streetlight', zone:'B2', condition:'Good',
    location:{ type:'Point', coordinates:[-74.003, 40.7148] },
    lastMaintenance: new Date('2024-01-20'), department:'Electrical', age:8 },
  { name:'Riverside Water Main', type:'Water Pipeline', zone:'C3', condition:'Moderate',
    location:{ type:'Point', coordinates:[-74.009, 40.711] },
    lastMaintenance: new Date('2023-11-05'), department:'Water', age:22 },
  { name:'Central Park Road', type:'Road', zone:'A1', condition:'Critical',
    location:{ type:'Point', coordinates:[-74.001, 40.7138] },
    lastMaintenance: new Date('2023-03-18'), department:'Roads', age:15 },
  { name:'Downtown Hospital', type:'Hospital', zone:'B2', condition:'Good',
    location:{ type:'Point', coordinates:[-74.007, 40.7158] },
    lastMaintenance: new Date('2024-02-10'), department:'Health', age:30 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany({});
  await Asset.deleteMany({});
  await Issue.deleteMany({});

  const users = await User.create([
    { name:'Admin User',    email:'admin@city.gov',    password:'admin123',   role:'Admin' },
    { name:'City Officer',  email:'officer@city.gov',  password:'officer123', role:'Department Officer', department:'Roads' },
    { name:'Jane Citizen',  email:'citizen@gmail.com', password:'citizen123', role:'Citizen' },
  ]);
  console.log(`Created ${users.length} users`);

  const assets = await Asset.create(ASSETS.map(a => ({ ...a, createdBy: users[0]._id })));
  console.log(`Created ${assets.length} assets`);

  await Issue.create([
    { type:'Pothole', description:'Large pothole on Main St', severity:'High', status:'Open',
      department:'Roads', reporter: users[2]._id, asset: assets[3]._id,
      location:{ type:'Point', coordinates:[-74.004, 40.7125] } },
    { type:'Water Leak', description:'Visible water leak near Riverside pipeline', severity:'Critical', status:'Open',
      department:'Water', reporter: users[2]._id, asset: assets[2]._id,
      location:{ type:'Point', coordinates:[-74.009, 40.711] } },
  ]);
  console.log('Created sample issues');

  console.log('\n✅ Seed complete!\n');
  console.log('Demo logins:');
  console.log('  Admin:   admin@city.gov    / admin123');
  console.log('  Officer: officer@city.gov  / officer123');
  console.log('  Citizen: citizen@gmail.com / citizen123\n');
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
