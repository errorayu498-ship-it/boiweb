import { useState, useEffect } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { motion } from "framer-motion"; import { FaDiscord, FaYoutube, FaTiktok, FaInstagram, FaSnapchat, FaSpotify, FaSteam, FaStore, FaPlus, FaTrash } from "react-icons/fa";

const ICONS = { discord: <FaDiscord />, youtube: <FaYoutube />, tiktok: <FaTiktok />, instagram: <FaInstagram />, snapchat: <FaSnapchat />, spotify: <FaSpotify />, steam: <FaSteam />, shop: <FaStore />, };

export default function BioSite() { const [dashboard, setDashboard] = useState(false); const [visits, setVisits] = useState(0); const [spotifyTrack, setSpotifyTrack] = useState("Not Playing");

const [data, setData] = useState({ name: "Your Name", avatar: "https://via.placeholder.com/150", socials: [ { type: "discord", url: "" }, { type: "instagram", url: "" }, ], });

useEffect(() => { const saved = localStorage.getItem("bio-data"); if (saved) setData(JSON.parse(saved));

const v = Number(localStorage.getItem("visits") || 0) + 1;
localStorage.setItem("visits", v);
setVisits(v);

// Fake Spotify now playing (simple version)
const tracks = ["Warrior Mode 🎧", "Night Vibes 🔥", "Chill Beats ❄️"]; 
setSpotifyTrack(tracks[Math.floor(Math.random() * tracks.length)]);

}, []);

const save = () => { localStorage.setItem("bio-data", JSON.stringify(data)); alert("Saved!"); };

const addSocial = () => { setData({ ...data, socials: [...data.socials, { type: "discord", url: "" }] }); };

const removeSocial = (i) => { setData({ ...data, socials: data.socials.filter((_, idx) => idx !== i) }); };

return ( <div className="min-h-screen bg-gradient-to-br from-black via-red-900 to-black flex items-center justify-center overflow-hidden relative">

{/* neon stars */}
  {[...Array(30)].map((_, i) => (
    <motion.div key={i} className="absolute w-1 h-1 bg-red-500 rounded-full shadow-[0_0_10px_red]"
      initial={{ y: -20 }} animate={{ y: "110vh" }}
      transition={{ duration: 5 + Math.random() * 5, repeat: Infinity }}
      style={{ left: `${Math.random() * 100}%` }} />
  ))}

  {!dashboard ? (
    <Card className="bg-black/60 backdrop-blur-xl border border-red-600 shadow-[0_0_30px_red] text-white w-80">
      <CardContent className="flex flex-col items-center gap-3 p-6">
        <img src={data.avatar} className="w-24 h-24 rounded-full border-2 border-red-500 shadow-[0_0_20px_red]" />
        <h1 className="text-xl font-bold text-red-400">{data.name}</h1>

        <p className="text-xs text-red-300">🎵 {spotifyTrack}</p>
        <p className="text-xs text-gray-400">👁️ Visits: {visits}</p>

        <div className="flex flex-wrap gap-2 justify-center">
          {data.socials.map((s, i) => s.url && (
            <a key={i} href={s.url} target="_blank" rel="noreferrer">
              <Button className="rounded-full bg-red-600 hover:bg-red-700 shadow-[0_0_15px_red]">{ICONS[s.type]}</Button>
            </a>
          ))}
        </div>

        <Button onClick={() => setDashboard(true)} className="bg-red-700 mt-2">Dashboard</Button>
      </CardContent>
    </Card>
  ) : (
    <Card className="bg-black/80 text-white w-96">
      <CardContent className="p-4 space-y-2">
        <h2 className="text-lg font-bold">Dashboard</h2>

        <input className="w-full p-1 text-black" placeholder="Name" value={data.name}
          onChange={e => setData({ ...data, name: e.target.value })} />

        <input className="w-full p-1 text-black" placeholder="Avatar URL" value={data.avatar}
          onChange={e => setData({ ...data, avatar: e.target.value })} />

        {data.socials.map((s, i) => (
          <div key={i} className="flex gap-1">
            <select className="p-1 text-black" value={s.type}
              onChange={e => {
                const arr = [...data.socials];
                arr[i].type = e.target.value;
                setData({ ...data, socials: arr });
              }}>
              {Object.keys(ICONS).map(k => <option key={k}>{k}</option>)}
            </select>
            <input className="flex-1 p-1 text-black" placeholder="URL" value={s.url}
              onChange={e => {
                const arr = [...data.socials];
                arr[i].url = e.target.value;
                setData({ ...data, socials: arr });
              }} />
            <Button onClick={() => removeSocial(i)} className="bg-red-600"><FaTrash /></Button>
          </div>
        ))}

        <Button onClick={addSocial} className="bg-red-500 w-full"><FaPlus /> Add Social</Button>

        <div className="flex gap-2">
          <Button onClick={save} className="bg-red-600">Save</Button>
          <Button onClick={() => setDashboard(false)} variant="secondary">Back</Button>
        </div>
      </CardContent>
    </Card>
  )}
</div>

); }
