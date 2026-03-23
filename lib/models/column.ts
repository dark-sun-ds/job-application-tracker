import mongoose, { Schema, Document, Model } from "mongoose";

export interface IColumnDoc extends Document {
  name: string;
  boardId: mongoose.Types.ObjectId;
  order: number;
  jobApplications: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const ColumnSchema = new Schema<IColumnDoc>(
  {
    name: {
      type: String,
      required: true,
    },
    boardId: {
      type: Schema.Types.ObjectId,
      ref: "Board",
      required: true,
      index: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
    jobApplications: [
      {
        type: Schema.Types.ObjectId,
        ref: "JobApplication",
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Column ||
  mongoose.model<IColumnDoc>("Column", ColumnSchema);

// const ColumnModel: Model<IColumn> =
//   (mongoose.models.Column as Model<IColumn>) ||
//   mongoose.model<IColumn>("Column", ColumnSchema);

// export default ColumnModel;
