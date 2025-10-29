    import { useState } from "react";
    import { v4 as uuidv4 } from "uuid";
    import { useLocalStorage } from "../hooks/useLocalStorage";
    import type { Note } from "../types";

    export default function NotesManager() {
    const [notes, setNotes] = useLocalStorage<Note[]>("notes_v1", []);
    const [text, setText] = useState("");
    const [priority, setPriority] = useState<Note["priority"]>("normal");

    const add = () => {
        if (!text.trim()) return;
        const n: Note = { id: uuidv4(), text: text.trim(), priority, createdAt: new Date().toISOString() };
        setNotes(prev => [n, ...prev]);
        setText("");
    };

    const del = (id: string) => setNotes(prev => prev.filter(x => x.id !== id));
    const changePriority = (id: string, p: Note["priority"]) => setNotes(prev => prev.map(n => n.id === id ? { ...n, priority: p } : n));

    const grouped = {
        important: notes.filter(n => n.priority === "important"),
        normal: notes.filter(n => n.priority === "normal"),
        delayed: notes.filter(n => n.priority === "delayed"),
    };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input 
          className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Write your note here..." 
        />
        <select 
          value={priority} 
          onChange={e => setPriority(e.target.value as any)} 
          className="p-3 border border-gray-200 rounded-xl cursor-pointer focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
        >
          <option value="important">Important</option>
          <option value="normal">Normal</option>
          <option value="delayed">Delayed</option>
        </select>
        <button 
          onClick={add} 
          className="px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl hover:from-green-700 hover:to-emerald-800  cursor-pointer transition-all duration-200 shadow-sm"
        >
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(["important","normal","delayed"] as const).map(k => (
          <div key={k} className="border border-gray-200 rounded-2xl overflow-hidden">
            <div className={`p-3 text-white font-semibold capitalize ${
              k === "important" ? "bg-gradient-to-r from-red-500 to-pink-600" :
              k === "normal" ? "bg-gradient-to-r from-blue-500 to-cyan-600" :
              "bg-gradient-to-r from-gray-500 to-gray-600"
            }`}>
              {k} ({grouped[k].length})
            </div>
            <ul className="p-3 space-y-3 max-h-80  overflow-y-auto">
              {grouped[k].map(n => (
                <li key={n.id} className="p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-sm text-gray-800">{n.text}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(n.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 ml-3">
                      <select 
                        value={n.priority} 
                        onChange={e => changePriority(n.id, e.target.value as any)} 
                        className="p-1 border border-gray-200 cursor-pointer rounded-lg text-xs focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="important">Important</option>
                        <option value="normal">Normal</option>
                        <option value="delayed">Delayed</option>
                      </select>
                      <button 
                        onClick={() => del(n.id)} 
                        className="text-red-600 text-xs cursor-pointer hover:scale-125 transition-colors duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}