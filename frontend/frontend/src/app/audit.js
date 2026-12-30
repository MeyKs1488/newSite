import { useReactFlow } from "@xyflow/react";

// перевірка чи користувач не єблан

export function identicalCommand(nodes) {
    const commands = new Set();
    for ( const node of nodes ) {
        if (node.id.includes("command")) {
            const firstSet = commands.size
            commands.add(node.data.text)
            if (firstSet == commands.size) {
                return false
            }
        } 
    }
    return true
}