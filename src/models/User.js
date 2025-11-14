import mongoose from "mongoose"

const REGEX_PERSON_NAME = /^[A-Za-záéíóúÁÉÍÓÚñÑ ]+$/

const userSchema = new mongoose.Schema({
  name: {
    required: true,
    type: String,
    minlength: 3,
    maxlength: 125,
    validate: {
      validator: (v) => REGEX_PERSON_NAME.test(v),
      message: props => `${props.value} contiene caracteres inválidos.`
    }
  },
  email: { required: true, type: String, unique: true },
  password: { required: true, type: String, minlength: 4 },
  role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true })

export default mongoose.model("User", userSchema)
