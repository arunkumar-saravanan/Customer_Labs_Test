import React, { useState } from "react";
import { Layout, Typography, Button } from "antd";
import SegmentPopup from "./components/SegmentPopup";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh", background: "#f7f9fc" }}>
      {/* Header Section */}
      <Header
        style={{
          background: "#088F8F",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
        }}
      >
        {/* Left corner heading */}
        <Title
          level={4}
          style={{
            margin: 0,
            color: "white",
            fontWeight: 600,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          View Audience
        </Title>

        {/* Optional right-side action button */}
        <Button
          type="primary"
          onClick={() => setShowPopup(true)}
          style={{ fontFamily: "Poppins, sans-serif", color:'#088F8F',backgroundColor:'white', border:'1px solid white' }}
        >
          Save Segment
        </Button>
      </Header>

      {/* Main Content */}
      <Content style={{ padding: "35px" }}>
        {showPopup && <SegmentPopup onClose={() => setShowPopup(false)} />}
      </Content>
    </Layout>
  );
}

export default App;
