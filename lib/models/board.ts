import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBoardDoc extends Document {
  name: string;
  userId: string;
  columns: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const BoardSchema = new Schema<IBoardDoc>(
  {
    name: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
      index: true,
    },
    columns: [
      {
        type: Schema.Types.ObjectId,
        ref: "Column",
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Board ||
  mongoose.model<IBoardDoc>("Board", BoardSchema);

// const BoardModel: Model<IBoard> =
//   (mongoose.models.Board as Model<IBoard>) ||
//   mongoose.model<IBoard>("Board", BoardSchema);

// export default BoardModel;
