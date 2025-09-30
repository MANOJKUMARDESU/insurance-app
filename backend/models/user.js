const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({ 
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String,       
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true  
    },
    role: { 
        type: String,
        enum: ['customer', 'admin', 'agent'],
        default: 'customer'
    },
    createdAt: {    
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
},{timestamps: true});

exports.User = mongoose.model('User', userSchema);