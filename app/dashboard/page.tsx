import KanbanBoard from "@/components/kanban-board";
import { ROUTES } from "@/const/routes";
import { getSession } from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { Board, Column } from "@/lib/models";
import { IBoard } from "@/lib/models/models.types";
import { redirect } from "next/navigation";

async function getBoard(userId: string): Promise<IBoard> {
  "use cache";
  await connectDB();

  const boardDoc = await Board.findOne({
    userId: userId,
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  if (!boardDoc) return null;

  const board = JSON.parse(JSON.stringify(boardDoc)) as IBoard;

  return board;
}

async function Dashboard() {
  const session = await getSession();

  if (!session) redirect(ROUTES.SIGN_IN);

  const board = await getBoard(session.user.id);
  console.log('dash');
  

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
}

export default Dashboard;
