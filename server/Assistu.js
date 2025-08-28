const mongoose= require('mongoose');

const AssistSchema= new mongoose.Schema({
    username: String,
    details:String,
    cost:Number,
    createdAt: { type: Date, default: Date.now }
});

module.exports =mongoose.model('Assistu',AssistSchema);