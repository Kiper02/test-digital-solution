import { IUser } from "@/lib/types/user.type";

interface ICheckboxProps {
  user: IUser;
  setUsers: (users: IUser[]) => void;
  users: IUser[];
}

export default function Checkbox({ user, setUsers, users }: ICheckboxProps) {
  const updateUser = async () => {
    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isChecked: !user.isChecked }),
      });
      if (!response.ok) {
        throw new Error("Failed to update user");
      }

      const updatedUser = await response.json();
      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
      console.log("User updated:", updatedUser);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div className="flex items-center">
      <input
        id="checked-checkbox"
        type="checkbox"
        value=""
        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        checked={user.isChecked}
        onChange={updateUser}
      />
    </div>
  );
}
