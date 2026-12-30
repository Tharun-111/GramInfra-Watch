require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Asset = require('../models/Asset');
const Issue = require('../models/Issue');

// Private local demo only: require empty database, never delete existing records.
async function seed() {
  if (process.env.DEMO_SEED !== 'yes') throw Error('Set DEMO_SEED=yes only for an empty local demonstration database');
  await mongoose.connect(process.env.MONGO_URI);
  if (await User.exists({}) || await Asset.exists({}) || await Issue.exists({})) throw Error('Refusing to seed non-empty database');
  const credentials = process.env.DEMO_PASSWORD;
  if (!credentials || credentials.length < 12) throw Error('Set DEMO_PASSWORD with at least 12 characters');
  const admin = await User.create({name:'Demo panchayat coordinator',email:'admin@example.invalid',password:credentials,role:'Admin'});
  const resident = await User.create({name:'Demo resident',email:'resident@example.invalid',password:credentials,role:'Citizen'});
  // Zero coordinates indicate placeholder in this disconnected API scaffold, not actual assets.
  const fixture = [
    ['Village link road','Village road','Marudham','Critical','Panchayat works',15],
    ['East hamlet handpump','Handpump / borewell','Thendral','Critical','Drinking water team',12],
    ['South field irrigation channel','Irrigation canal','Semmozhi','Moderate','Water users association',8],
  ];
  const assets = await Asset.create(fixture.map(([name,type,zone,condition,department,age])=>({name,type,zone,condition,department,age,location:{type:'Point',coordinates:[0,0]},createdBy:admin._id})));
  await Issue.create({type:'Handpump failure / no water',description:'Fictional loss of handpump pressure',severity:'High',department:'Drinking water team',asset:assets[1]._id,reporter:resident._id,location:{type:'Point',coordinates:[0,0]}});
  console.log('Fictional rural demo seed created.');
}
seed().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>mongoose.disconnect());
