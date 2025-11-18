"use server";

import { Card, List } from "antd";

async function getStudents() {
  // SSG: data di-cache (static)
  const res = await fetch("https://dummyjson.com/users", {
    cache: "force-cache", // SSG
  });
  const data = await res.json();
  return data.users;
}

export default async function SSGStudentsPage() {
  const students = await getStudents();

  return (
    <Card title="SSG Students (Static)">
      <p>// SSG cocok untuk data yang jarang berubah</p>
      <List
        bordered
        dataSource={students}
        renderItem={(item) => (
          <List.Item>{item.firstName} {item.lastName}</List.Item>
        )}
      />
    </Card>
  );
}
