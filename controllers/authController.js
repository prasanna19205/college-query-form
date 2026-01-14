const User = require('../models/User');
exports.showSignup = (req,res)=> res.render('auth/signup', { title: 'Signup' });
exports.signupUser = async (req,res)=>{
  try{
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.render('auth/signup', { error: 'Email already in use', title: 'Signup' });
    const user = new User({ name, email, password, role });
    await user.save();
    req.session.user = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.redirect('/dashboard');
  }catch(err){ console.error(err); res.render('auth/signup', { error: 'Something went wrong', title: 'Signup' }); }
};
exports.showLogin = (req,res)=> res.render('auth/login', { title: 'Login' });
exports.loginUser = async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.render('auth/login', { error: 'Invalid credentials', title: 'Login' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.render('auth/login', { error: 'Invalid credentials', title: 'Login' });
    req.session.user = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.redirect('/dashboard');
  }catch(err){ console.error(err); res.render('auth/login', { error: 'Something went wrong', title: 'Login' }); }
};
exports.logoutUser = (req,res)=>{
  req.session.destroy(err=>{ if (err) console.error(err); res.clearCookie('connect.sid'); res.redirect('/login'); });
};
