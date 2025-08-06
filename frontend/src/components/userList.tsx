"use client";

import { IUser } from "@/lib/types/user.type";
import UserItem from "./userItem";
import { useState } from "react";

export default function UserList({
  users,
  setUsers,
}: {
  users: IUser[];
  setUsers: (users: IUser[]) => void;
}) {
  const [currentUser, setCurrentUser] = useState<IUser | null>(null);
  const [highlightedUser, setHighlightedUser] = useState<string | null>(null);

  const dragStartHandler = (
    e: React.DragEvent<HTMLDivElement>,
    user: IUser,
  ) => {
    setCurrentUser(user);
  };

  const dragEndHandler = (e: React.DragEvent<HTMLDivElement>) => {
    setHighlightedUser(null);
  };

  const dragOverHandler = (e: React.DragEvent<HTMLDivElement>, user: IUser) => {
    e.preventDefault();
    setHighlightedUser(user.id);
  };

  const dropHandler = async (
    e: React.DragEvent<HTMLDivElement>,
    targetUser: IUser,
  ) => {
    e.preventDefault();
    setHighlightedUser(null);

    if (!currentUser || currentUser.id === targetUser.id) return;

    const updatedUsers = [...users];
    const currentIndex = updatedUsers.findIndex((u) => u.id === currentUser.id);
    const targetIndex = updatedUsers.findIndex((u) => u.id === targetUser.id);

    const [movedUser] = updatedUsers.splice(currentIndex, 1);

    if (currentIndex < targetIndex) {
      updatedUsers.splice(targetIndex, 0, movedUser);

      for (let i = currentIndex; i < targetIndex; i++) {
        updatedUsers[i].order -= 1;
      }
      movedUser.order = targetUser.order;
    } else {
      updatedUsers.splice(targetIndex, 0, movedUser);

      for (let i = targetIndex + 1; i <= currentIndex; i++) {
        updatedUsers[i].order += 1;
      }
      movedUser.order = targetUser.order;
    }

    const sortedUsers = updatedUsers.sort((a, b) => a.order - b.order);
    setUsers(sortedUsers);

    try {
      const response = await fetch(`/api/users/${currentUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ order: targetUser.order }),
      });

      if (!response.ok) throw new Error("Failed to update user order");
    } catch (error) {
      console.error("Error updating user order:", error);
      setUsers([...users]);
    }
  };

  return (
    <div>
      {users
        .sort((a, b) => a.order - b.order)
        .map((user) => (
          <UserItem
            users={users}
            key={user.id}
            user={user}
            setUsers={setUsers}
            dragStartHandler={dragStartHandler}
            dragEndHandler={dragEndHandler}
            dragOverHandler={dragOverHandler}
            dropHandler={dropHandler}
            highlightedUser={highlightedUser}
          />
        ))}
    </div>
  );
}
