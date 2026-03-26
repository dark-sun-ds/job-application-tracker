"use client";

import { IBoard, IColumn, IJobApplication } from "@/lib/models/models.types";
import {
  Award,
  Calendar,
  CheckCircle2,
  Mic,
  MoreVertical,
  Trash2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "@base-ui/react";
import CreateJobApplicationDialog from "./create-job-application-dialog";
import JobApplicationCard from "./job-application-card";
import { useBoard } from "@/lib/hooks/useBoards";

type TKanbanBoard = {
  board: IBoard;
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
  sortedColumns,
}: {
  column: IColumn;
  config: TColConfig;
  boardId: string;
  sortedColumns: IColumn[];
}) {
  const sortedJobs =
    column.jobApplications.sort((a, b) => a.order - b.order) || [];

  return (
    <Card className="min-w-[300px] flex-shrink-0 shadow-md p-0">
      <CardHeader
        className={`${config.color} text-white rounded-t-lg pb-3 pt-3`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {config.icon}
            <CardTitle className="text-base font-semibold">
              {column.name}
            </CardTitle>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button className="h-8 w-8 flex items-center justify-center hover:bg-white/20">
                <MoreVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-fit p-2" align="end">
              <DropdownMenuItem className="text-base text-destructive">
                <Trash2 className="mr-2" />
                Delete Column
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pt-4 bg-gray-50/50 min-h-[400px] rounded-b-lg">
        {sortedJobs.map((job) => (
          <SortableJobCard key={job._id} job={job} columns={sortedColumns} />
        ))}
        <CreateJobApplicationDialog columnId={column._id} boardId={boardId} />
      </CardContent>
    </Card>
  );
}

function SortableJobCard({
  job,
  columns,
}: {
  job: IJobApplication;
  columns: IColumn[];
}) {
  return (
    <div>
      <JobApplicationCard job={job} columns={columns} />
    </div>
  );
}

const KanbanBoard = ({ board, userId }: TKanbanBoard) => {
  const { columns, moveJob } = useBoard(board);
  console.log('Kanban');
  

  const sortedColumns = columns.sort((a, b) => a.order - b.order) || [];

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
              sortedColumns={sortedColumns}
            ></DroppableColumn>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
