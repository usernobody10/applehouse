import { Schema, model, models } from 'mongoose'

const emailSchema = new Schema({
    email: String,
    isActive: {
        type: Boolean,
        default: false
    },
    unsuscribeToken: String
}, {
    versionKey: false,
    timestamps: true
})

export default models.Email || model('Email', emailSchema)