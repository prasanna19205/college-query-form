require('dotenv').config();
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_query_solver', {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(()=> console.log('MongoDB connected')).catch(err=> console.error('Mongo connect error', err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'devsecret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_query_solver' }),
  cookie: { maxAge: 1000*60*60*24 }
}));

app.use((req,res,next)=>{
  res.locals.currentUser = req.session.user || null;
  next();
});

const authRoutes = require('./routes/authRoutes');
const queryRoutes = require('./routes/queryRoutes');

app.use('/', authRoutes);
app.use('/queries', queryRoutes);

app.get('/', (req,res)=>{
  if (req.session.user) return res.redirect('/dashboard');
  res.redirect('/login');
});

app.get('/dashboard', async (req,res)=>{
  if (!req.session.user) return res.redirect('/login');
  const Query = require('./models/Query');
  let latest = [];
  try { latest = await Query.find({ student: req.session.user.id }).sort({createdAt:-1}).limit(5); } catch(e){}
  res.render('dashboard', { title: 'Dashboard', latestQueries: latest });
});

app.use((req,res)=>{
  res.status(404).render('404', { title: 'Page not found'});
});

app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
