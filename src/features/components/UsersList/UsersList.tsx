import React, { useState, useTransition, useMemo } from "react";
import './UsersList.css';
import { AnimatedComponent } from "./AnimatedComponent";

const names = [
  "Олег", "Вікторія", "Андрій", "Марія", "Іван", "Олена", "Дмитро", "Катерина", "Сергій", "Юлія",
  "Максим", "Анастасія", "Олександр", "Наталія", "Владислав", "Ірина", "Павло", "Тетяна", "Євген", "Світлана",
  "Руслан", "Оксана", "Богдан", "Людмила", "Микита", "Дарина", "Артур", "Ганна", "Роман", "Валерія"
];
const SKELETON_COUNT = 6;

function getRandomName() {
  return names[Math.floor(Math.random() * names.length)] +
    ' ' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + '.';
}

const users = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: getRandomName()
}));

export function UsersList() {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(users);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);

    startTransition(() => {
      setFiltered(
        users.filter(u =>
          u.name.toLowerCase().includes(value.toLowerCase())
        )
      );
    });
  };

  const skeletonItems = useMemo(
    () => Array.from({ length: SKELETON_COUNT }).map((_, i) => (
      <li key={i} className="skeleton-item">
        <span className="skeleton" />
      </li>
    )),
    []
  );

  return (
    <div className="users-list-container">
      <div className="images-container">
        <img className='chat-avatar' src='https://dmitripavlutin.com/118bc6d32d941ce629f1f18206fefc6f/legacy-4.svg' alt="avatar" />
        <img className='chat-avatar' src='https://dmitripavlutin.com/2539ba977c8a8880be97d01c03835a88/concurrent-4.svg' alt="avatar" />
      </div>
      <AnimatedComponent />
      <h2>Список користувачів</h2>
      <input
        value={search}
        onChange={handleSearch}
        placeholder="Пошук користувача..."
        className="users-list-search"
      />
      {isPending ? (
        <ul className="users-list">
          {skeletonItems}
        </ul>
      ) : (
        <ul className="users-list">
          {filtered.length > 0 ? (
            filtered.map(user => (
              <li key={user.id} className="users-list-item">{user.name}</li>
            ))
          ) : (
            <li className="users-list-item">Користувачів не знайдено</li>
          )}
        </ul>
      )}
    </div>
  );
}
