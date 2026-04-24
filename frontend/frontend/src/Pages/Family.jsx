import { useEffect, useState } from 'react';
import { API } from '../api';
import toast from 'react-hot-toast';
import { Plus, X } from 'lucide-react';
import "./Family.css";

const RELATIONSHIPS = ['self','spouse','child','parent','sibling','grandparent','other'];
const AVATARS = ['👨','👩','👦','👧','👴','👵','🧑'];

/* =========================
   MODAL COMPONENT
========================= */
function MemberModal({ member, onClose, onSave }) {
  const [form, setForm] = useState(
    member || {
      name: '',
      age: '',
      relationship: 'self',
      bloodGroup: '',
      allergies: '',
      notes: '',
      avatar: '👨'
    }
  );

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...form,
        age: Number(form.age),
        allergies: form.allergies
          ? form.allergies.split(',').map(s => s.trim())
          : []
      };

      if (member) {
        const res = await API.put(`/family/${member._id}`, payload);
        onSave(res.data.data, 'update');
        toast.success("Updated!");
      } else {
        const res = await API.post('/family', payload);
        onSave(res.data.data, 'create');
        toast.success("Added!");
      }

      onClose();
    } catch {
      toast.error("Failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    
    <div className="modal" onClick={e => e.stopPropagation()}>

  {/* 🔥 HEADER */}
  <div className="modal-header">
    <h3>➕ Add Member</h3>
    <button onClick={onClose}><X size={18}/></button>
  </div>

  {/* 🔥 AVATARS */}
  <div className="avatar-select">
    {["🧑", "👩", "👨", "👴", "👵", "👶"].map((a) => (
      <span
        key={a}
        className={`avatar ${form.avatar === a ? "active" : ""}`}
        onClick={() => setForm({ ...form, avatar: a })}
      >
        {a}
      </span>
    ))}
  </div>

  {/* 🔥 FORM */}
  <form onSubmit={handleSubmit}>

    <input
      placeholder="Name"
      value={form.name}
      onChange={e => setForm({...form, name: e.target.value})}
    />

    <input
      type="number"
      placeholder="Age"
      value={form.age}
      onChange={e => setForm({...form, age: e.target.value})}
    />

    <select
      value={form.relationship}
      onChange={e => setForm({...form, relationship: e.target.value})}
    >
      {RELATIONSHIPS.map(r => <option key={r}>{r}</option>)}
    </select>

    <input
      placeholder="Blood Group"
      value={form.bloodGroup}
      onChange={e => setForm({...form, bloodGroup: e.target.value})}
    />

    <input
      placeholder="Allergies (comma separated)"
      value={form.allergies}
      onChange={e => setForm({...form, allergies: e.target.value})}
    />

    <button className="btn">
      {loading ? "Saving..." : "Save"}
    </button>

  </form>
</div>
  );
}

/* =========================
   MAIN COMPONENT
========================= */
export default function Family() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  /* FETCH MEMBERS */
  useEffect(() => {
    API.get('/family')
      .then(r => {
        if (r.data.data.length === 0) {
          setMembers(getDefaultMembers());
        } else {
          setMembers(r.data.data);
        }
      })
      .catch(() => {
        setMembers(getDefaultMembers());
      })
      .finally(() => setLoading(false));
  }, []);

 const getDefaultMembers = () => [
  {
    _id: "1",
    name: "Rithish",
    age: 22,
    relationship: "self",
    avatar: "🧑",
    bloodGroup: "O+",
    allergies: ["dust"]
  },
  {
    _id: "2",
    name: "Father",
    age: 50,
    relationship: "parent",
    avatar: "👨",
    bloodGroup: "A+",
    allergies: ["diabetes"]
  },
  {
    _id: "3",
    name: "Mother",
    age: 45,
    relationship: "parent",
    avatar: "👩",
    bloodGroup: "B+",
    allergies: []
  },
  {
    _id: "4",
    name: "Brother",
    age: 18,
    relationship: "sibling",
    avatar: "👦",
    bloodGroup: "O+",
    allergies: ["pollen"]
  },
  {
    _id: "5",
    name: "Grandmother",
    age: 70,
    relationship: "grandparent",
    avatar: "👵",
    bloodGroup: "AB+",
    allergies: ["BP"]
  },

  /* 🔥 NEW MEMBERS ADDED */

  {
    _id: "6",
    name: "Sister",
    age: 20,
    relationship: "sibling",
    avatar: "👧",
    bloodGroup: "B+",
    allergies: ["cold"]
  },
  {
    _id: "7",
    name: "Grandfather",
    age: 75,
    relationship: "grandparent",
    avatar: "👴",
    bloodGroup: "A+",
    allergies: ["BP", "sugar"]
  },
  {
    _id: "8",
    name: "Uncle",
    age: 48,
    relationship: "other",
    avatar: "👨",
    bloodGroup: "O+",
    allergies: []
  },
  {
    _id: "9",
    name: "Aunt",
    age: 44,
    relationship: "other",
    avatar: "👩",
    bloodGroup: "AB+",
    allergies: ["dust"]
  },
  {
    _id: "10",
    name: "Cousin",
    age: 16,
    relationship: "child",
    avatar: "👦",
    bloodGroup: "B+",
    allergies: ["pollen"]
  }
];
  return (
    <div className="fade-in">

      {/* HEADER */}
      <div className="page-header">
        <h1>Family Members</h1>
        <button className="btn" onClick={() => setShowModal(true)}>
          <Plus size={16}/> Add
        </button>
      </div>

      {/* MEMBERS */}
      {loading ? <p>Loading...</p> : (
        <div className="family-grid">
          {members.map(m => (
            <div key={m._id} className="family-card">

              <div className="avatar">{m.avatar}</div>

              <h3 className="name">{m.name}</h3>

              <p className="info">Age: {m.age}</p>
              <p className="info">Blood: {m.bloodGroup || "N/A"}</p>
              <p className="info relation">{m.relationship}</p>

              <div className="allergies">
                {m.allergies?.length > 0 ? (
                  m.allergies.map((a, i) => (
                    <span key={i} className="tag">{a}</span>
                  ))
                ) : (
                  <span className="no-allergy">No allergies</span>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <MemberModal
          member={editing}
          onClose={() => {
            setShowModal(false);
            setEditing(null);
          }}
          onSave={(m) => setMembers(prev => [...prev, m])}
        />
      )}
    </div>
  );
}