const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const QuerySchema = new Schema({
  title: {type:String, required:true},
  description: {type:String, required:true},
  student: {type:Schema.Types.ObjectId, ref:'User', required:true},
  status: {type:String, enum:['unanswered','answered'], default:'unanswered'},
  answer: {type:String},
  answeredBy: {type:Schema.Types.ObjectId, ref:'User'},
  createdAt: {type:Date, default:Date.now},
  answeredAt: {type:Date}
});
module.exports = mongoose.model('Query', QuerySchema);
