"use client";

import UserList from "@/components/userList";
import { IUser } from "@/lib/types/user.type";
import { useCallback, useEffect, useState, useRef } from "react";

export default function Home() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  const getUsers = useCallback(
    async (reset = false) => {
      try {
        setLoading(true);
        const currentPage = reset ? 1 : page;
        const params = new URLSearchParams({
          name,
          page: currentPage.toString(),
          limit: "20",
        });

        const response = await fetch(`/api/users?${params.toString()}`);
        if (!response.ok) throw new Error("Ошибка при получении данных");

        const data = await response.json();
        const newUsers = data.data || [];

        if (reset) {
          setUsers(newUsers);
          setPage(2);
        } else {
          setUsers((prev) => [...prev, ...newUsers]);
          setPage((prev) => prev + 1);
        }

        setHasMore(newUsers.length > 0);
      } finally {
        setLoading(false);
      }
    },
    [name, page],
  );

  useEffect(() => {
    setPage(1);
    getUsers(true);
  }, [name]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          getUsers();
        }
      },
      { threshold: 1.0 },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [loading, hasMore, getUsers]);

  return (
    <div className="w-screen h-screen">
      <div className="w-full h-full flex justify-center items-center flex-col">
        <input
          key={"user_search"}
          className="w-1/3 py-1.5 px-2 rounded border border-blue-600"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="w-2/3 h-full p-2 flex flex-col gap-2 overflow-y-auto">
          {users.length > 0 ? (
            <>
              <UserList users={users} setUsers={setUsers} />
              <div ref={loaderRef} className="p-4 text-center">
                {loading && <div>Загрузка...</div>}
                {!hasMore && <div>Пользователи закончились</div>}
              </div>
            </>
          ) : (
            <div>Пользователи не найдены</div>
          )}
        </div>
      </div>
    </div>
  );
}
