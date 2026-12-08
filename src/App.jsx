import { useState } from 'react';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import Header from './Header';
import FilterBar from './FilterBar';
import StatusBar from './StatusBar';
import Floor from './Floor';
import Card from './Card';
import FloorSetupModal from './components/FloorSetupModal';

export default function App() {
  const [tab, setTab] = useState("Overview");
  const editMode = tab === "Edit layout";
  const [site, setSite] = useState({ name: "Demo site", w: 1280, h: 680, img: "" });
  const [setupOpen, setSetupOpen] = useState(false);

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Topbar />
      <div className="grid grid-cols-[220px_minmax(0,1fr)] flex-1 min-h-0 bg-[#f0f2f5]">
        <Sidebar />
        <div className="flex flex-col gap-4 px-6 py-5 min-w-0 min-h-0">
          <Header tab={tab} setTab={setTab} onSetup={() => setSetupOpen(true)} />
          <FilterBar editMode={editMode} />
          <StatusBar />
          <Floor editMode={editMode}>
            <Card />
          </Floor>

          {setupOpen && (
            <FloorSetupModal
              site={site}
              onClose={() => setSetupOpen(false)}
              onSave={(next) => {
                setSite(next);
                setSetupOpen(false);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};