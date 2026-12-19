
const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error('Email is invalid');
            }
        }
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 8,
        validate(value) {
            if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).+$/.test(value)) {
                throw new Error('Password must contain uppercase, lowercase, number and special character');
            }
        }
    },
    age: {
        type: Number,
        default: 18,
        validate(value) {
            if (value <= 0) {
                throw new Error('Age must be greater than 0');
            }
        }
    },
    monthlyBudget: {
        type: Number,
        default: 0,
        validate(value) {
            if (value < 0) {
                throw new Error('Monthly budget cannot be negative');
            }
        }
    },
    tokens: [{
        type: String,
        required: true
    }]
});

// Hash password before saving
userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 8);
    }
});

// Find user by email and password
userSchema.statics.findByCredentials = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error('Unable to login');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error('Unable to login');
    }

    return user;
};

// Generate JWT token
userSchema.methods.generateToken = async function () {
    const token = jwt.sign(
        { _id: this._id.toString() },
        'mysecretkey'
    );

    this.tokens = this.tokens.concat(token);
    await this.save();

    return token;
};

// Hide password and tokens
userSchema.methods.toJSON = function () {
    const user = this.toObject();

    delete user.password;
    delete user.tokens;

    return user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
