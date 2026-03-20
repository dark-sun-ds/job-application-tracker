import KanbanBoard from "@/components/kanban-board";
import { ROUTES } from "@/const/routes";
import { getSession } from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { Board, Column } from "@/lib/models";
import { redirect } from "next/navigation";

const Dashboard = async () => {
  const session = await getSession();

  if (!session) redirect(ROUTES.SIGN_IN);

  await connectDB();

  const board = await Board.findOne({
    userId: session.user.id,
  }).lean();

  const columns = await Promise.all(
    board
      ? board.columns.map(async (col) => {
          const id = col.toString();
          return await Column.findOne({
            boardId: board._id,
          }).lean();
        })
      : [],
  );

  const fullBoard = {
    ...board,
    columns
  };
  console.log({ fullBoard });

  return (
    board && (
      <div className="min-h-screen">
        <div className="container mx-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-black">{board.name}</h1>
            <p className="text-gray-600">Track your job application</p>
          </div>
          <KanbanBoard board={board} userId={session.user.id} />
        </div>
      </div>
    )
  );
};

export default Dashboard;
