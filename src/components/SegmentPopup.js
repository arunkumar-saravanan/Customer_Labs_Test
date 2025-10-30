import React, { useState } from "react";
import { Drawer, Input, Select, Button, message, Typography, Space, Tag } from "antd";
import { LeftOutlined } from "@ant-design/icons";
import { sendToWebhook } from "../utils/webhook";
import SchemaDropdown from "./SchemaDropdown";
const { Text, Title } = Typography;

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function SegmentPopup({ onClose }) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([""]); // start with one empty dropdown

  const handleAddDropdown = () => {
    if (selectedSchemas.length >= schemaOptions.length) {
      message.info("All schemas added");
      return;
    }
    setSelectedSchemas((s) => [...s, ""]);
  };

  const handleChange = (index, val) => {
    setSelectedSchemas((prev) => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
  };

  const handleRemove = (index) => {
    setSelectedSchemas((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!segmentName) { message.error("Segment name is required!"); return; }
    const filled = selectedSchemas.filter((v) => v);
    if (filled.length === 0) { message.warning("Please add at least one schema."); return; }
    const formattedSchemas = filled.map((schema) => {
      const label = schemaOptions.find((opt) => opt.value === schema)?.label || schema;
      return { [schema]: label };
    });
    const payload = { segment_name: segmentName, schema: formattedSchemas };
    console.log(payload);
    await sendToWebhook(payload); 
    message.success("Segment saved successfully!"); 
    onClose();
  };

  const availableOptionsForSelect = (index) => {
    return schemaOptions.filter((opt) => !selectedSchemas.includes(opt.value) || opt.value === selectedSchemas[index]);
  };

  return (
    <Drawer placement="right" width="30%" closable={false} open bodyStyle={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 18, backgroundColor: "#fff", padding: 0 }} headerStyle={{ display: "none" }}>
      <div style={{ backgroundColor: "#088F8F", color: "#fff", padding: "16px 24px", display: "flex", alignItems: "center", gap: 10 }}>
        <Button type="text" icon={<LeftOutlined />} onClick={onClose} style={{ color: "#fff", fontWeight: 500, fontSize: 18, border: "none", background: "transparent" }} />
        <Title level={3} style={{ margin: 0, fontWeight: 500, fontSize: 24, color: "#fff" }}>Saving Segment</Title>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
        <Text strong style={{ fontWeight: 500, fontSize: 18 }}>Enter the Name of the Segment</Text>
        <Input placeholder="Name of the segment" size="large" value={segmentName} onChange={(e) => setSegmentName(e.target.value)} style={{ marginTop: 8, marginBottom: 20 }} />
        <Text style={{ fontWeight: 500, fontSize: 18 }}>To save your segment, you need to add the schemas to build the query</Text>
        <div style={{ margin: "16px 0" }}>
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: "50%", background: "#00b96b" }}></span>
            <Text style={{ fontSize: 18, fontWeight: 500 }}>- User Traits</Text>
            <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: "50%", background: "#ff4d4f", marginLeft: 16 }}></span>
            <Text style={{ fontSize: 18, fontWeight: 500 }}>- Group Traits</Text>
          </div>
          <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 16 }}>
            {selectedSchemas.map((value, idx) => (
              <SchemaDropdown key={idx} value={value} index={idx} selectedSchemas={selectedSchemas.filter((v) => v)} onChange={(i, val) => handleChange(idx, val)} onRemove={(i) => handleRemove(idx)} />
            ))}
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <Button type="link" onClick={handleAddDropdown} style={{ color: "#088F8F", fontWeight: 500, fontSize: 18, padding: 0 }}>+ Add new schema</Button>
        </div>
      </div>
      <div style={{ textAlign: "left", marginTop: 20, padding: "0 24px 24px" }}>
        <Space>
          <Button type="primary" onClick={handleSave} style={{ backgroundColor: "#088F8F", color: "white", fontWeight: 500, border: "none", fontSize: 18, height: 46, borderRadius: 6 }}>Save the Segment</Button>
          <Button onClick={onClose} style={{ fontWeight: 500, fontSize: 18, height: 46, borderRadius: 6 }}>Cancel</Button>
        </Space>
      </div>
    </Drawer>
  );
}
