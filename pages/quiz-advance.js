import React, { useState } from 'react';
import { Button, Modal, Tabs, Collapse, message } from 'antd';

const { TabPane } = Tabs;
const { Panel } = Collapse;

function QuizAdvanced() {
  const [visible, setVisible] = useState(false);

  const showModal = () => {
    setVisible(true);
  };

  const handleOk = () => {
    setVisible(false);
    message.success('Modal closed successfully!');
  };

  const handleCancel = () => {
    setVisible(false);
    message.success('Modal closed successfully!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <Button type="primary" onClick={showModal}>
        Show Info
      </Button>

      <Modal
        title="Information Modal"
        visible={visible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="OK"
        cancelText="Cancel"
      >
        <Tabs defaultActiveKey="1">
          <TabPane tab="Details" key="1">
            Details
          </TabPane>
          <TabPane tab="More Info" key="2">
            More Info
          </TabPane>
        </Tabs>
      </Modal>

      <div style={{ marginTop: '20px' }}>
        <Collapse>
          <Panel header="Panel 1" key="1">
            <p>Panel 1.</p>
          </Panel>
          <Panel header="Panel 2" key="2">
            <p>Panel 2.</p>
          </Panel>
        </Collapse>
      </div>
    </div>
  );
}

export default QuizAdvanced;
