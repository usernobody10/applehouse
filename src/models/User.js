import { Schema, model, models } from 'mongoose'

const userSchema = new Schema({
    username: String,
    password: {
        type: String,
        select: false
    },
    email: String,
    admin: {
        type: Boolean,
        default: false
    },
    favorites: [{
        type: Schema.Types.ObjectId,
        ref: 'Product',
        default: []
    }]
}, {
    versionKey: false,
    timestamps: true
})

export default models.User || model('User', userSchema)