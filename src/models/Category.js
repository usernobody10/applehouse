import { Schema, model, models } from 'mongoose'

const categorySchema = new Schema({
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

export default models.Category || model('Category', categorySchema)