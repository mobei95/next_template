import DB from "@/db"

const { mongoose: MONGODB } = DB;

// mongoose 实例
const MongoDB = MONGODB.mongoose();

const UserSchema = new MongoDB.Schema({
  // 邮箱。当前唯一身份入口，必须唯一。
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },

  // 昵称
  nickname: {
    type: String
  },
}, {
  versionKey: false,
  timestamps: {
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
});

export default MongoDB.models.user || MongoDB.model("user", UserSchema);