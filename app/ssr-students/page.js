"use server";

import { Card, List } from "antd";

async function getStudentsSSR() {
  // SSR: fetch setiap request
  const res = await fetch("https://dummyjson.com/users", {
    cache: "no-store", // SSR
  });
  const data = await res.json();
  return data.users;
}

export default async function SSRStudentsPage() {
  const students = await getStudentsSSR();

  return (
    <Card title="SSR Students (Dynamic)">
      <p>// SSR cocok untuk data yang harus selalu real-time</p>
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
