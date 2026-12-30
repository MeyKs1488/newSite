'use client'

import styles from "./page.module.css";
import { ReactFlow, Background, Controls, applyEdgeChanges, applyNodeChanges, addEdge, MiniMap, Position, Handle, useReactFlow } from '@xyflow/react';
import { useState, useCallback } from 'react'
import '@xyflow/react/dist/style.css';
import axios from "axios";
import { save } from "./connection";

import { Message, ButtonInline, State, ButtonReply, Start, Command } from "./instruction";



const initialNodes = [];
const initialEdges = [];



const nodeTypes = {
  msg: Message,
  bin: ButtonInline,
  stt: State,
  brp: ButtonReply,
  str: Start,
  cmm: Command,
}



export default function Page() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [listInstruction, setListInstruction] = useState(false)

  

  const saveProj = async () => {
    const data = {
      nodes: nodes,
      edges: edges
    }
    const response = await save(data)
    return response
  }

  const addMsg = () => {
  const New = {
    id: `message-${Date.now()}`,
    data: {text: "Текст повідомлення бота"},
    type: "msg",
    position: { x: 0, y: 0 },
  }
  setNodes((nodes) => [...nodes, New])
  return
}

const addBin = () => {
  const New = {
    id: `buttonInline-${Date.now()}`,
    data: {text: "Текст кнопки під повідомленням бота"},
    type: "bin",
    position: { x: 0, y: 0 },
  }
  setNodes((nodes) => [...nodes, New])
  return
}

const addStt = () => {
  const New = {
    id: `state-${Date.now()}`,
    data: {text: "Стан"},
    type: "stt",
    position: { x: 0, y: 0 },
  }
  setNodes((nodes) => [...nodes, New])
  return
  }

const addBrp = () => {
  const New = {
    id: `buttonReply-${Date.now()}`,
    data: {text: "Reply"},
    type: "brp",
    position: { x: 0, y: 0 },
  }
  setNodes((nodes) => [...nodes, New])
  return
  }

const addStr = () => {
  const New = {
    id: `command-${Date.now()}`,
    data: {},
    type: "str",
    position: { x: 0, y: 0 },
  }
  setNodes((nodes) => [...nodes, New])
  return
  }

const addCmm = () => {
  const New = {
    id: `command-${Date.now()}`,
    data: {text: "Текст виклику команди"}, 
    type: "cmm",
    position: { x: 0, y: 0 },
  }
  console.log(New)
  setNodes((nodes) => [...nodes, New])
  console.log(nodes)
  return
  }

  

  const onNodesChange = useCallback(
  (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
  [],
);
const onEdgesChange = useCallback(
  (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
  []
);
const onConnect = useCallback(
  (params) => {
    const customizedEdge = { ...params };

    if (params.source.includes('state')) {
      customizedEdge.style = { strokeDasharray: '10 5 2 5', stroke: '#db1010', strokeWidth: 2 };
      customizedEdge.animated = true;
    } else if (params.source.includes('buttonInline')) {
      customizedEdge.style = { stroke: '#3b82f6', strokeWidth: 2 };
    } else if (params.source.includes('message')) {
      customizedEdge.style = { stroke: '#000000', strokeWidth: 2 };
    } else if (params.source.includes('buttonReply')) {
      customizedEdge.style = { stroke: 'rgb(0, 31, 124)', strokeWidth: 2 };
    } 

    setEdges((edgesSnapshot) => addEdge(customizedEdge, edgesSnapshot));
  },
  []
);

// const audit = () => {

// }

  return (
    <div className={styles.screen}>
      <button onClick={() => setListInstruction(!listInstruction)}>Додати повідомлення</button>
      { listInstruction ? <div>
        <button onClick={() => {addMsg()}}>Повідомлення</button>
        <button onClick={() => {addBin()}}>Кнопка під повідомленням</button>
        <button onClick={() => {addBrp()}}>Reply</button>
        <button onClick={() => {addStt()}}>Стан</button>
        <button onClick={() => {addStr()}}>Старт</button>
        <button onClick={() => {addCmm()}}>Команда</button>
        </div> : <div></div> }
        <button onClick={() => {saveProj()}}>Save</button>
      <div style={{ height: '90vh', width: '90vw' }}>
        <ReactFlow nodes={nodes} edges={edges} onEdgesChange={onEdgesChange} onNodesChange={onNodesChange} onConnect={onConnect} nodeTypes={nodeTypes}>
        </ReactFlow>
      </div>
    </div>
  );
}