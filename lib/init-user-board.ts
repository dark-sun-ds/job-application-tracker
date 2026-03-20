import { Columns } from "lucide-react";
import connectDB from "./db";
import { Board, Column } from "./models";
import { IColumn } from "./models/column";
import jobApplication from "./models/job-application";
import { IBoard } from "./models/board";

const DEFAULT_COLUMNS = [
  { name: "Wish List", order: 0 },
  {
    name: "Applied",
    order: 1,
  },
  {
    name: "Interviewing",
    order: 2,
  },
  {
    name: "Offer",
    order: 3,
  },
  {
    name: "Rejected",
    order: 4,
  },
];

export async function initUserBoard(userId: string) {
  try {
    await connectDB();

    // Check board
    const existingBoard = await Board.findOne({ userId, name: "Jobies" });

    if (existingBoard) {
      return existingBoard;
    }

    const board = await Board.create({
      name: "Jobies",
      userId,
      columns: [],
    });

    const columns = await Promise.all(
      DEFAULT_COLUMNS.map((col) =>
        Column.create({
          name: col.name,
          order: col.order,
          boardId: board._id,
          jobApplications: [],
        }),
      ),
    );

    board.columns = columns.map((col) => col._id);
    await board.save();

    return board;
  } catch (err) {
    throw err;
  }
}
