"use client";

import column from "@/lib/models/column";
import { Board, Column } from "@/lib/models/models.types";
import {
  Award,
  Calendar,
  CheckCircle2,
  Mic,
  MoreHorizontal,
  MoreVertical,
  Trash2,
  XCircle,
} from "lucide-react";
import { Card, CardHeader } from "./ui/card";

type TKanbanBoard = {
  board: Board;
  userId: string;
};

type TColConfig = { color: string; icon: React.ReactNode };

const COLUMN_CONFIG: TColConfig[] = [
  {
    color: "bg-cyan-500",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    color: "bg-purple-500",
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  {
    color: "bg-green-500",
    icon: <Mic className="h-4 w-4" />,
  },
  {
    color: "bg-yellow-500",
    icon: <Award className="h-4 w-4" />,
  },
  {
    color: "bg-red-500",
    icon: <XCircle className="h-4 w-4" />,
  },
];

function DroppableColumn({
  column,
  config,
  boardId,
}: {
  column: Column;
  config: TColConfig;
  boardId: string;
}) {

  return <Card>
    <CardHeader className={`${config.color}`}>
      {column.name}
    </CardHeader>
  </Card>;
}

const KanbanBoard = ({ board, userId }: TKanbanBoard) => {
  const columns = board.columns;
  return (
    <div>
      <div>
        {columns.map((col, ind) => {
          const config = COLUMN_CONFIG[ind];
          return (
            <DroppableColumn
              key={col._id}
              column={col}
              config={config}
              boardId={board._id}
            ></DroppableColumn>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
