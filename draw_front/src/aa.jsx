import React, { useState, useEffect, useRef } from 'react';

const DrawIoEmbed =({
                       initialXml = '',
                       onSave,
                       onClose,
                       config = {}
                     }) => {
  const iframeRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [xmlData, setXmlData] = useState(initialXml);

  // draw.io 嵌入URL配置
  const DRAWIO_URL = 'https://embed.diagrams.net/?embed=1&ui=min&proto=json';

  // 默认配置
  const defaultConfig = {
    embedMode: 'auto',
    ui: 'min',
    chrome: 0,
    customFonts: 0,
    saveAndExit: 1,
    zoom: 1,
    noExitBtn: 0,
    noSaveBtn: 0,
    lang: 'zh',
    spin: 1,
    proto: 'json',
    ...config
  };

  // 构建查询参数
  const buildQueryParams = () => {
    const params = new URLSearchParams();
    Object.entries(defaultConfig).forEach(([key, value]) => {
      params.append(key, value);
    });
    return params.toString();
  };

  // 向 iframe 发送消息
  const sendMessage = (action, data = {}) => {
    if (!iframeRef.current || !isLoaded) return;

    const message = {
      action,
      ...data
    };

    iframeRef.current.contentWindow.postMessage(JSON.stringify(message), '*');
  };

  // 初始化加载XML
  const loadXml = (xml) => {
    if (xml && iframeRef.current) {
      sendMessage('load', {
        xml: xml,
        autosave: 1
      });
    }
  };

  // 监听来自 iframe 的消息
  useEffect(() => {
    const handleMessage = (event) => {
      try {
        // 检查消息来源
        if (!event.origin.includes('diagrams.net') && !event.origin.includes('draw.io')) {
          return;
        }

        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;

        switch (data.event) {
          case 'init':
            setIsLoaded(true);
            if (xmlData) {
              loadXml(initialXml);
            }
            break;

          case 'save':
            const savedXml = data.xml;
            setXmlData(savedXml);

            // 调用保存回调
            if (onSave) {
              onSave(savedXml);
            }

            // 如果配置了保存后关闭
            if (defaultConfig.saveAndExit) {
              sendMessage('exit');
            }
            break;

          case 'exit':
            if (onClose) {
              onClose();
            }
            break;

          case 'export':
            console.log('导出数据:', data);
            break;

          default:
            console.log('收到消息:', data);
        }
      } catch (error) {
        console.error('消息处理错误:', error);
      }
    };
    iframeRef.current.contentWindow.location.href = 'https://embed.diagrams.net/?embed=1&saveAndExit=1&proto=json';

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [xmlData, onSave, onClose]);

  // 组件方法
  const saveDiagram = () => {
    sendMessage('save');
  };

  const exportDiagram = (format = 'xmlpng') => {
    sendMessage('export', { format, xml: xmlData });
  };

  const undo = () => {
    sendMessage('undo');
  };

  const redo = () => {
    sendMessage('redo');
  };

  const printDiagram = () => {
    sendMessage('print');
  };

  return (
    <div className="drawio-container">
      {/* 工具栏 */}
      {/*<div className="drawio-toolbar">*/}
      {/*  <button*/}
      {/*    onClick={saveDiagram}*/}
      {/*    disabled={!isLoaded}*/}
      {/*    className="drawio-btn drawio-btn-primary"*/}
      {/*  >*/}
      {/*    保存*/}
      {/*  </button>*/}
      {/*  <button*/}
      {/*    onClick={undo}*/}
      {/*    disabled={!isLoaded}*/}
      {/*    className="drawio-btn"*/}
      {/*  >*/}
      {/*    撤销*/}
      {/*  </button>*/}
      {/*  <button*/}
      {/*    onClick={redo}*/}
      {/*    disabled={!isLoaded}*/}
      {/*    className="drawio-btn"*/}
      {/*  >*/}
      {/*    重做*/}
      {/*  </button>*/}
      {/*  <div className="drawio-export-dropdown">*/}
      {/*    <button className="drawio-btn">导出</button>*/}
      {/*    <div className="drawio-export-menu">*/}
      {/*      <button onClick={() => exportDiagram('xmlpng')}>PNG + XML</button>*/}
      {/*      <button onClick={() => exportDiagram('png')}>PNG</button>*/}
      {/*      <button onClick={() => exportDiagram('svg')}>SVG</button>*/}
      {/*      <button onClick={() => exportDiagram('pdf')}>PDF</button>*/}
      {/*      <button onClick={() => exportDiagram('jpg')}>JPG</button>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*  <button*/}
      {/*    onClick={printDiagram}*/}
      {/*    disabled={!isLoaded}*/}
      {/*    className="drawio-btn"*/}
      {/*  >*/}
      {/*    打印*/}
      {/*  </button>*/}
      {/*  {onClose && (*/}
      {/*    <button*/}
      {/*      onClick={onClose}*/}
      {/*      className="drawio-btn drawio-btn-danger"*/}
      {/*    >*/}
      {/*      关闭*/}
      {/*    </button>*/}
      {/*  )}*/}
      {/*</div>*/}

      {/* draw.io iframe */}
      <iframe
        ref={iframeRef}
       // src={`${DRAWIO_URL}?${buildQueryParams()}`}
        title="Draw.io Diagram Editor"
        style={{
          width: '100%',
          height: 'calc(100vh - 60px)',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}
        allowFullScreen
      />
    </div>
  );
};

export default DrawIoEmbed;
