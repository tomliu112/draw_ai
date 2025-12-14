import React, {useCallback, useMemo, useState} from 'react';
import DrawIoEmbed from './aa';
import PromptInput from "./PromptInput";

const App = () => {
  const [showEditor, setShowEditor] = useState(true);


  // 示例XML数据
  const sampleXml = `<mxfile host="app.diagrams.net">
    <diagram name="页面-1" id="C5RBs43oDa-KdzZeNtuy">
      <mxGraphModel dx="1042" dy="587" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
        <root>
          <mxCell id="0"/>
          <mxCell id="1" parent="0"/>
          <mxCell id="2" value="Hello Worldbbb" style="rounded=0;whiteSpace=wrap;html=1;" vertex="1" parent="1">
            <mxGeometry x="120" y="120" width="120" height="60" as="geometry"/>
          </mxCell>
        </root>
      </mxGraphModel>
    </diagram>
  </mxfile>`;
  const [diagramXml, setDiagramXml] = useState(sampleXml);


  // 保存处理函数
  // const handleSave = (xml) => {
  //   console.log('保存的XML:', xml);
  //  // setDiagramXml(xml);
  //   alert('图表已保存！');
  // };

  const handleClose = useCallback(() => {
    setShowEditor(false);
  }, []);

  const handleSave = useCallback((xml) => {
    console.log('保存的XML:', xml);
     setDiagramXml(xml);
    alert('图表已保存！');  }, []);

  // 创建新图表
  const createNewDiagram = () => {

    setDiagramXml(' ');
    setShowEditor(true);
  };

  // 编辑现有图表
  const editDiagram = () => {
    if (diagramXml) {
      setShowEditor(true);
      console.log("ddd")
      createNewDiagram();
    } else {
      createNewDiagram();
      console.log("ccc")

    }
  };

  // 清除图表
  const clearDiagram = () => {
   setDiagramXml('');

  };

  return (
    <div className="app-container">
      <h1>Draw.io 嵌入式编辑器示例</h1>
      <div style={{ padding: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <PromptInput  setDiagramXml={setDiagramXml}/>
        {/*<input value={prompt} onChange={(e) => setPrompt(e.target.value)} style={{ flex: 1, padding: 8 }} />*/}
        {/*<button onClick={generate} disabled={loading} style={{ padding: '8px 12px' }}>{loading ? 'Generating...' : 'Generate'}</button>*/}
        {/*<button onClick={downloadXml} style={{ padding: '8px 12px' }}>Download .drawio</button>*/}
      </div>

      <div className="control-panel">
        {/*<button onClick={createNewDiagram} className="btn btn-primary">*/}
        {/*  创建新图表*/}
        {/*</button>*/}

        <button onClick={editDiagram} className="btn btn-secondary">
          创建新图表
        </button>

        {/*<button onClick={clearDiagram} className="btn btn-danger">*/}
        {/*  初始化*/}
        {/*</button>*/}
      </div>

      {showEditor ? (
        <div className="editor-modal">
          <div className="modal-content">
            <DrawIoEmbed
              initialXml={diagramXml}
              onSave={handleSave}
              onClose={() => setShowEditor(false)}
              config={{
                saveAndExit: 0, // 0: 不自动关闭, 1: 保存后关闭
                ui: 'min',      // min: 最小化界面, kennedy: 完整界面
                lang: 'zh'      // 中文界面
              }}
            />
          </div>
        </div>
      ) : (
        <div className="preview-panel">
          <h3>图表预览</h3>
          {diagramXml ? (
            <div>
              <p>图表已保存，点击"编辑图表"进行修改</p>
              <textarea
                value={diagramXml.substring(0, 500) + '...'}
                readOnly
                rows="5"
                style={{ width: '100%' }}
              />
            </div>
          ) : (
            <p>暂无图表数据</p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
