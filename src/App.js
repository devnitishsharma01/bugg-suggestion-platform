import React, { useState } from 'react';
import { Upload, Button, List, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const App = () => {
    const [fileContent, setFileContent] = useState('');
    const [results, setResults] = useState([]);

    const handleFileUpload = (file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            setFileContent(event.target.result);
            // Simulate the AST parser result
            setResults([
                'Warning: useEffect missing dependencies on line 12',
                'Warning: Unused variable on line 20'
            ]);
        };
        reader.readAsText(file);
        return false;
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>React Bug Fix Suggestion Platform</h1>
            <Upload beforeUpload={handleFileUpload} showUploadList={false}>
                <Button icon={<UploadOutlined />}>Upload Code File</Button>
            </Upload>
            <div style={{ marginTop: '20px' }}>
                {results.length > 0 && (
                    <List
                        header={<div>Bug Fix Suggestions</div>}
                        bordered
                        dataSource={results}
                        renderItem={(item) => <List.Item>{item}</List.Item>}
                    />
                )}
            </div>
        </div>
    );
};

export default App;
