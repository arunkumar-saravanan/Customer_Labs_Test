import React from "react";
import { Select, Button, Tooltip, Row, Col } from "antd";
import { MinusCircleOutlined } from "@ant-design/icons";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function SchemaDropdown({ value, index, selectedSchemas, onChange, onRemove }) {
  const availableOptions = schemaOptions.filter((opt) => !selectedSchemas.includes(opt.value) || opt.value === value);
  return (
    <Row gutter={8} align="middle" style={{ width: "100%", marginTop: 8, justifyContent: "space-between" }}>
      <Col flex="32px">
        <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: "50%", backgroundColor: value && ["first_name","last_name","gender","age"].includes(value) ? "#00b96b" : value ? "#ff4d4f" : "#d9d9d9" }} />
      </Col>
      <Col flex="auto">
        <Select value={value || undefined} onChange={(val) => onChange(index, val)} options={availableOptions} placeholder="Select schema" style={{ width: "100%" }} size="large" />
      </Col>
      <Col flex="40px">
        <Tooltip title="Remove schema">
          <div onClick={() => onRemove(index)} style={{ width: "80%", height: "4px", backgroundColor: "#B2BABB", borderRadius: "2px", cursor: "pointer", transition: "background-color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#E74C3C")} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FADBD8")}></div>
        </Tooltip>
      </Col>
    </Row>
  );
}
