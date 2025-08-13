'use client';
import React from 'react';
import { Typography, Divider, Button, Space, Card } from 'antd';

const { Title, Paragraph } = Typography;

function Home() {
  return (
    <div style={{
      padding: 24,
      maxWidth: 600,
      margin: '40px auto',
      backgroundColor: '#f9f9f9',
      borderRadius: 12,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
        Emergency Contacts
      </Title>

      <div style={{ marginBottom: 24 }}>
        <Paragraph style={{ fontSize: 16, marginBottom: 8 }}>
          <strong>Name:</strong> Stevanus<br />
          <strong>Phone:</strong> 0892-1202-9482
        </Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
      </div>

      <Divider style={{ borderColor: '#e0e0e0' }} />

      <div style={{ marginBottom: 24 }}>
        <Paragraph style={{ fontSize: 16, marginBottom: 8 }}>
          <strong>Name:</strong> Pipin<br />
          <strong>Phone:</strong> 0856-1211-0192
        </Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
      </div>

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <Button type="ghost">Back</Button>
      </div>
    </div>
  );
};

export default Home;
