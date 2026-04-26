import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Check, Layout, Code, Eye, X, Bot } from 'lucide-react';

const ProductionProjects = () => {
  const [open, setOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false); // New state for viewing info
  const [editId, setEditId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null); // Track which one to show
  
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      title: 'Gemini AI Assistant', 
      tech: 'LLM / React', 
      status: 'Live',
      info: 'An authentic, adaptive AI collaborator integrated to handle complex tasks with high performance and a touch of wit.'
    },
    { 
      id: 2, 
      title: 'Mobile Banking App', 
      tech: 'React Native', 
      status: 'Live',
      info: 'Secure real-time access to banking services, featuring biometric login and instant wire transfers.'
    }
  ]);

  const [formData, setFormData] = useState({ title: '', tech: '', info: '' });

  const handleSave = () => {
    if (formData.title && formData.tech) {
      if (editId) {
        setProjects(projects.map(p => p.id === editId ? { ...p, ...formData } : p));
      } else {
        setProjects([...projects, { ...formData, id: Date.now(), status: 'Development' }]);
      }
      setOpen(false);
    }
  };

  return (
    <section className="bg-[#111] text-white py-24 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4">
              Project of our <span className="text-[#CAFF33]">Production</span>
            </h2>
            <p className="text-gray-400">Manage deployments and view detailed project documentation.</p>
          </div>
          <button 
            onClick={() => { setEditId(null); setFormData({title:'', tech:'', info:''}); setOpen(true); }}
            className="bg-[#CAFF33] text-black px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-[#d4ff5e] transition-all"
          >
            <Plus size={18} /> Add Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => { setSelectedProject(project); setViewOpen(true); }}
              className="bg-[#1c1c1c] border border-white/5 rounded-[2rem] p-8 hover:border-[#CAFF33]/20 transition-all group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-[#111] border border-[#CAFF33]/20 rounded-2xl flex items-center justify-center">
                    {project.title.includes('Gemini') ? <Bot size={20} className="text-[#CAFF33]" /> : <Layout size={20} className="text-[#CAFF33]" />}
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={(e) => { e.stopPropagation(); setEditId(project.id); setFormData(project); setOpen(true); }} className="p-2 hover:text-[#CAFF33]"><Edit2 size={16} /></button>
                    <button onClick={(e) => { e.stopPropagation(); setProjects(projects.filter(p => p.id !== project.id)); }} className="p-2 hover:text-red-500"><Trash2 size={16} /></button>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 mb-4 font-mono text-xs"><Code size={14} />{project.tech}</div>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">{project.info}</p>
                <div className="text-[#CAFF33] text-xs font-bold flex items-center gap-1"><Eye size={14} /> View Details</div>
              </div>
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/5">
                <span className="text-[10px] uppercase tracking-widest text-[#CAFF33] font-bold">{project.status}</span>
                <div className="h-1 w-20 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#CAFF33] w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {viewOpen && selectedProject && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-[#1c1c1c] border border-white/10 w-full max-w-lg rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="p-10">
                <div className="flex justify-between items-center mb-8">
                   <h3 className="text-2xl font-bold">Project <span className="text-[#CAFF33]">Info</span></h3>
                   <button onClick={() => setViewOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#CAFF33] mb-1">Title</p>
                    <p className="text-xl text-white font-medium">{selectedProject.title}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Stack</p>
                    <p className="text-white font-mono">{selectedProject.tech}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Detailed Description</p>
                    <p className="text-gray-300 leading-relaxed bg-[#111] p-4 rounded-2xl border border-white/5">{selectedProject.info}</p>
                  </div>
                </div>
                <button onClick={() => setViewOpen(false)} className="w-full mt-10 bg-[#CAFF33] text-black py-4 rounded-full font-bold hover:bg-[#d4ff5e] transition-all">Close Details</button>
              </div>
            </div>
          </div>
        )}
        {open && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-[#1c1c1c] border border-white/10 w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in fade-in zoom-in duration-200">
              <h3 className="text-2xl font-bold mb-8">{editId ? 'Edit Project' : 'New Project'}</h3>
              <div className="space-y-5">
                <input className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#CAFF33]/30 outline-none" value={formData.title} placeholder="Name" onChange={(e) => setFormData({...formData, title: e.target.value})} />
                <input className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#CAFF33]/30 outline-none" value={formData.tech} placeholder="Tech" onChange={(e) => setFormData({...formData, tech: e.target.value})} />
                <textarea rows="4" className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#CAFF33]/30 outline-none resize-none" value={formData.info} placeholder="Project Info" onChange={(e) => setFormData({...formData, info: e.target.value})} />
              </div>
              <div className="flex gap-3 mt-10">
                <button onClick={() => setOpen(false)} className="flex-1 px-6 py-3 rounded-full border border-white/10 text-gray-400 font-medium hover:bg-white/5">Cancel</button>
                <button onClick={handleSave} className="flex-1 bg-[#CAFF33] text-black px-6 py-3 rounded-full font-bold hover:bg-[#d4ff5e] transition-all flex items-center justify-center gap-2"><Check size={18} /> {editId ? 'Update' : 'Launch'}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductionProjects;