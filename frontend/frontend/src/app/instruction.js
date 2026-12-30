'use client'

// правила приєднання вузлів

import { ReactFlow, Background, Controls, applyEdgeChanges, applyNodeChanges, addEdge, MiniMap, Position, Handle, useReactFlow } from '@xyflow/react';
import { connection } from 'next/server';

export function Message({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges } = useReactFlow();

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Повідомлення бота</p>
      <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/>
      <Handle type="source" position={Position.Left}/>
    </div>
  )
}

export function ButtonInline({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges, getNode } = useReactFlow();

  const connectionCheck = (connection) => {
    const nodeConnectionT = getNode(connection.target)
    const nodeConnectionS = getNode(connection.source)
    if (["msg"].includes(nodeConnectionT.type)) {
      return true
    }
    if (["msg"].includes(nodeConnectionS.type)) {
      return true
    }
    return false
  }

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right} isValidConnection={connectionCheck}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Кнопка повідомлення бота</p>
      <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/>
      <Handle type="source" position={Position.Left} isValidConnection={connectionCheck}/>
    </div>
  )
}

export  function State({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges, getNode } = useReactFlow();

  const connectionCheck = (connection) => {
    const nodeConnectionT = getNode(connection.target)
    const nodeConnectionS = getNode(connection.source)
    if (["msg"].includes(nodeConnectionT.type)) {
      return true
    }
    if (["msg"].includes(nodeConnectionS.type)) {
      return true
    }
    return false
  }

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right} isValidConnection={connectionCheck}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Стан</p>
      <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/>
      <Handle type="source" position={Position.Left} isValidConnection={connectionCheck}/>
    </div>
  )
}

export function ButtonReply({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges, getNode } = useReactFlow();

  const connectionCheck = (connection) => {
    const nodeConnectionT = getNode(connection.target)
    const nodeConnectionS = getNode(connection.source)
    if (["msg"].includes(nodeConnectionT.type)) {
      return true
    }
    if (["msg"].includes(nodeConnectionS.type)) {
      return true
    }
    return false
  }

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right} isValidConnection={connectionCheck}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Reply</p>
      <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/>
      <Handle type="source" position={Position.Left} isValidConnection={connectionCheck}/>
    </div>
  )
}

export function Start({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges, getNode } = useReactFlow();

  const connectionCheck = (connection) => {
    const nodeConnectionT = getNode(connection.target)
    const nodeConnectionS = getNode(connection.source)
    if (["msg"].includes(nodeConnectionT.type)) {
      return true
    }
    if (["msg"].includes(nodeConnectionS.type)) {
      return true
    }
    return false
  }

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right} isValidConnection={connectionCheck}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Старт</p>
      <p>/Start</p>
      {/* <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/> */}
      {/* <Handle type="source" position={Position.Left}/> */}
    </div>
  )
}

export function Command({id, data}) {
  const { updateNodeData } = useReactFlow();
  const { setNodes, setEdges } = useReactFlow();

  const connectionCheck = (connection) => {
    const nodeConnectionT = getNode(connection.target)
    const nodeConnectionS = getNode(connection.source)
    if (["msg"].includes(nodeConnectionT.type)) {
      return true
    }
    if (["msg"].includes(nodeConnectionS.type)) {
      return true
    }
    return false
  }

  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  return (
    <div>
      <Handle type="target" position={Position.Right} isValidConnection={connectionCheck}/>
      <button onClick={() => {handleDelete()}}>Видалити</button>
      <p>Команда</p>
      <p>/</p>
      <textarea className="nodrag" value={data.text} onChange={(e) => updateNodeData(id, { text: e.target.value })}/>
      {/* <Handle type="source" position={Position.Left}/> */}
    </div>
  )
}