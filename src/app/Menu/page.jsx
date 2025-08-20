

"use client"
import React, { useState } from "react";
import Link from "next/link";
import { Layout, Input, Button, Typography } from "antd";
import "../styles/global.css"; 

const { Header, Content } = Layout;
const { Title } = Typography;

export default function Home() {
  const [search, setSearch] = useState('');

  const handleSearch = () => {
    alert(search);
  };

  return (
    <Layout>
      <Header className="layoutt">
        <h1 className="abby">My Profile</h1>

        <div className="HM">
          <Link href="/">Home</Link>
          <Link href="/Menu">Menu</Link>
          <Link href="/Profile">Profile</Link>
        </div>

        <div className="DivInput">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="inputt"
            placeholder="Type a text"
            
          />
          <Button onClick={handleSearch}>Enter</Button>
        </div>
      </Header>

      <Content style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "90vh" }}>
        <Title style={{ fontSize: "100px", textAlign: "center" }}>Nothing here, click the profile page</Title>
      </Content>
    </Layout>
  );
}
