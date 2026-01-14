const Query = require('../models/Query');
exports.listQueries = async (req,res)=>{
  if (!req.session.user) return res.redirect('/login');
  const user = req.session.user;
  let queries;
  if (user.role === 'student') queries = await Query.find({ student: user.id }).populate('student').sort({ createdAt:-1 });
  else queries = await Query.find().populate('student').sort({ createdAt:-1 });
  res.render('queries/index', { title: 'Queries', queries });
};
exports.showNew = (req,res)=>{ if (!req.session.user) return res.redirect('/login'); res.render('queries/new', { title: 'Submit Query' }); };
exports.createQuery = async (req,res)=>{
  if (!req.session.user) return res.redirect('/login');
  try{ const { title, description } = req.body; const q = new Query({ title, description, student: req.session.user.id }); await q.save(); res.redirect('/queries'); }catch(e){ console.error(e); res.render('queries/new', { error: 'Failed to submit', title: 'Submit Query' }); }
};
exports.showQuery = async (req,res)=>{
  if (!req.session.user) return res.redirect('/login');
  const q = await Query.findById(req.params.id).populate('student').populate('answeredBy');
  if (!q) return res.status(404).render('404', { title: 'Not found' });
  res.render('queries/show', { title: q.title, query: q });
};
exports.answerQuery = async (req,res)=>{
  if (!req.session.user) return res.redirect('/login');
  try{ const { answer } = req.body; const q = await Query.findById(req.params.id); if (!q) return res.status(404).render('404', { title: 'Not found' }); q.answer = answer; q.status = 'answered'; q.answeredBy = req.session.user.id; q.answeredAt = new Date(); await q.save(); res.redirect('/queries/' + q._id); }catch(err){ console.error(err); res.redirect('/queries'); }
};
