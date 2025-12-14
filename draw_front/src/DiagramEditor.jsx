// src/components/DiagramEditor/DiagramEditor.jsx
import React, { useEffect, useRef, useState } from 'react';
//import { useSelector, useDispatch } from 'react-redux';
import { Button, Card, Dropdown } from 'react-bootstrap';
//import './DiagramEditor.css';

const xml1='<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<mxfile host="app.diagrams.net" agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36" version="29.2.4">\n' +
  '  <diagram name="Page-1" id="i4128jWkLVpdygCMvqEK">\n' +
  '    <mxGraphModel dx="894" dy="586" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">\n' +
  '      <root>\n' +
  '        <mxCell id="0" />\n' +
  '        <mxCell id="1" parent="0" />\n' +
  '        <mxCell id="pBrnFFadwGkdPFeqGxlT-2" parent="1" style="ellipse;whiteSpace=wrap;html=1;" value="sss" vertex="1">\n' +
  '          <mxGeometry height="80" width="120" x="160" y="150" as="geometry" />\n' +
  '        </mxCell>\n' +
  '      </root>\n' +
  '    </mxGraphModel>\n' +
  '  </diagram>\n' +
  '</mxfile>\n'

const DiagramEditor = () => {
  const iframeRef = useRef(null);
  const [editorLoaded, setEditorLoaded] = useState(false);
  const [xml,setXml]=useState(xml1)
  //const { xml, loading } = useSelector((state) => state.diagram);
  //const dispatch = useDispatch();

  // 初始化 draw.io 编辑器
  useEffect(() => {
    if (!iframeRef.current) return;

    const initEditor = () => {
      const iframe = iframeRef.current;
      const iframeWindow = iframe.contentWindow;

      // 加载 draw.io
      iframeWindow.location.href = 'https://embed.diagrams.net/?embed=1&ui=min&proto=json';

      // 监听消息
      window.addEventListener('message', handleMessage);

      setEditorLoaded(true);
    };

    initEditor();

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleMessage = (event) => {
    console.log("xxx")
    //if (event.source !== iframeRef.current.contentWindow) return;

    const message = event.data;

    console.log(message);

    if (message.event === 'init') {
      // 编辑器初始化完成
      console.log("sss")
      loadDiagram(xml);
      if (xml) {
        loadDiagram(xml);
      }
    } else if (message.event === 'export') {
      // 处理导出
      console.log('Export data:', message.data);
    }
  };
  const handleMessage2 = (event) => {
    console.log("vvv")
    //if (event.source !== iframeRef.current.contentWindow) return;

    const message = event.data;

    console.log(message);

    if (message.event === 'init') {
      // 编辑器初始化完成
      console.log("sss")
      loadDiagram(xml);
      if (xml) {
        loadDiagram(xml);
      }
    } else if (message.event === 'export') {
      // 处理导出
      console.log('Export data:', message.data);
    }
  };


  const loadDiagram = (xmlContent) => {
    const iframeWindow = iframeRef.current.contentWindow;
    console.log(xml)
    window.addEventListener('message', handleMessage2);

    iframeWindow.postMessage({
      action: 'load',
      xml: xml
    }, '*');
  };

  const saveDiagram = () => {
    const iframeWindow = iframeRef.current.contentWindow;
    window.addEventListener('message', handleMessage2);

    iframeWindow.postMessage({
      action: 'load',
      xml: xml
    }, '*');
  };

  const exportDiagram = async (format) => {
    try {
      const iframeWindow = iframeRef.current.contentWindow;
      iframeWindow.postMessage({
        action: 'export',
        format: format,
        xml: xml
      }, '*');
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  // 当 XML 更新时，重新加载图表
  // useEffect(() => {
  //   if (editorLoaded && xml && !loading) {
  //     setTimeout(() => loadDiagram(xml), 100);
  //   }
  // }, [xml, editorLoaded, loading]);

  return (
    <Card className="diagram-editor-card">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <span>图表编辑器</span>
        <div className="editor-toolbar">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={saveDiagram}
            className="me-2"
          >
            保存
          </Button>

          <Dropdown>
            <Dropdown.Toggle variant="success" size="sm">
              导出
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => exportDiagram('png')}>
                PNG 图片
              </Dropdown.Item>
              <Dropdown.Item onClick={() => exportDiagram('svg')}>
                SVG 矢量图
              </Dropdown.Item>
              <Dropdown.Item onClick={() => exportDiagram('pdf')}>
                PDF 文档
              </Dropdown.Item>
              <Dropdown.Item onClick={() => exportDiagram('xml')}>
                XML 文件
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </Card.Header>
      <Card.Body className="p-0">
        <iframe
          ref={iframeRef}
          style={{ width: '100%', height: '600px' }}
          title="Draw.io Editor"
          className="diagram-iframe"
          allowFullScreen
        />
      </Card.Body>
    </Card>
  );
};

export default DiagramEditor;
