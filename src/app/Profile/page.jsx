"use client"
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { UserOutlined, IdcardOutlined } from "@ant-design/icons"
import { Layout, Input, Button, Avatar, Card, Typography, message, Divider, Space } from "antd";
import "../styles/global.css";

const { Header } = Layout;
const { Text } = Typography;

export default function Home() {
    const [search, setSearch] = useState('');
    const [Show, setShow] = useState(false);

    useEffect(() => {
        message.success('Welcome to my profile');
    }, []);

    const handleSearch = () => {
        alert(search);
    };

    const edit = () => {
        alert("Edit successful")
    }

    const Delete = () => {
        alert("You cannot delete the Description")
    }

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

            <div>
                <div className="allDivContent" >
                    <div className="DivAvatar">
                        <Avatar
                            shape="square"
                            size={300}
                            src={<Image src="/ProfilePic.jpeg" width={250} height={250} />}
                        />
                        <Typography.Title style={{ display: "flex", justifyContent: "center" }}>
                            Abhitrath
                        </Typography.Title>
                        <Divider style={{ backgroundColor: "black" }} />
                        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
                            <Button onClick={() => setShow(true)} style={{ width: "100px" }} type="primary">View Profile</Button>
                            <Button onClick={() => setShow(false)} style={{ width: "100px" }} type="default" danger>Close Profile</Button>
                        </div>

                        {Show && (
                            <Card style={{ border: "solid black 1px" }}>

                                <div style={{ display: "flex", alignItems: "center", gap: "30px", width: "250px" }}>
                                    <div>
                                        <IdcardOutlined style={{ display: "flex", justifyContent: 'center', fontSize: "40px" }} />
                                    </div>

                                    <div>
                                        <p>Name: Abhirath</p>
                                        <Divider />
                                        <Typography.Paragraph >
                                            <span style={{ fontWeight: "bold" }}>Description:</span>
                                            Welcome to my profile
                                            This project showcases
                                            different Ant Design
                                        </Typography.Paragraph>
                                        <Divider />
                                        <Typography.Text type="secondary">
                                            This page demonstrates Ant Design
                                        </Typography.Text>
                                    </div>
                                </div>
                            </Card>
                        )}
                    </div>

                    <div className="DivAllDash" >
                        <Card className="cardd" >
                            <Typography>
                                <Typography.Title style={{ fontSize: "30px", fontWeight: "bold" }}><UserOutlined />About me:</Typography.Title>
                                <Typography.Paragraph>
                                    Hi iam Abhirath, now iam 16 years old.
                                    I enjoy exploring new technologies and
                                    experimenting with creative coding projects.
                                    My hobby is sleep and watch some anime or
                                    movies. I have goal, my goal is to be
                                    senior javascript, ai and software
                                    engineer and then be rich.
                                </Typography.Paragraph>
                                <Divider />
                                <Space direction="horizontal">
                                    <Button type="primary" onClick={edit}>Edit</Button>
                                    <Button danger onClick={Delete}>Delete</Button>
                                    <Button ghost type="primary">Cancel</Button>
                                    <Button disabled>Disabled</Button>
                                </Space>
                                <Divider />
                            </Typography>
                        </Card>



                    </div>


                </div>
                <Divider/>
                <div style={{marginLeft:"20px",marginTop:"30px"}}>
                    <Card className="card2" style={{ border: "solid black 1px", height: "250px",width:"1200px" }}>
                        <Space direction="vertical">
                            <span style={{ fontWeight: "bold" }}>Email:</span> <Text copyable>abhirath1906@gmail.com</Text>
                            <span style={{ fontWeight: "bold" }}> Phone:</span> <Text copyable>082122935778</Text>
                            <span style={{ fontWeight: "bold" }}>Quotes:</span> <Text editable>You have no enemies</Text>

                        </Space>
                    </Card>
                </div>
            </div>
        </Layout>
    );
}
