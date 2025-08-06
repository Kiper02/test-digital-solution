"use client";

import { IUser } from "@/lib/types/user.type";
import Checkbox from "./ui/checkbox";

interface IUserItemProps {
  user: IUser;
  dragStartHandler: (e: React.DragEvent<HTMLDivElement>, user: IUser) => void;
  dragEndHandler: (e: React.DragEvent<HTMLDivElement>) => void;
  dragOverHandler: (e: React.DragEvent<HTMLDivElement>, user: IUser) => void;
  dropHandler: (e: React.DragEvent<HTMLDivElement>, user: IUser) => void;
  highlightedUser: string | null;
  setUsers: (users: IUser[]) => void;
  users: IUser[];
}

export default function UserItem({
  user,
  dragStartHandler,
  dragEndHandler,
  dragOverHandler,
  dropHandler,
  highlightedUser,
  setUsers,
  users,
}: IUserItemProps) {
  return (
    <div
      className={`w-full rounded px-2.5 py-1.5 flex items-center gap-2 hover:bg-gray-100 transition-all duration-200 
        ${highlightedUser === user.id ? "bg-blue-50 shadow-md" : ""}`}
      draggable={true}
      onDragStart={(e) => dragStartHandler(e, user)}
      onDragEnd={(e) => dragEndHandler(e)}
      onDragOver={(e) => dragOverHandler(e, user)}
      onDrop={(e) => dropHandler(e, user)}
    >
      <Checkbox user={user} setUsers={setUsers} users={users} />
      <p className="flex-1">{user.name}</p>
    </div>
  );
}
