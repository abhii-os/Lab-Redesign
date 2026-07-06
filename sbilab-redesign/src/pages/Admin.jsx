import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useSiteData } from "../context/SiteDataContext";

const defaultPublication = {
  title: "",
  authors: "",
  year: new Date().getFullYear(),
  venue: "",
  type: "Journal",
};

const defaultMember = {
  name: "",
  role: "",
};

export default function Admin() {
  const { admin, login, logout, user } = useAuth();
  const { siteData, setSiteData } = useSiteData();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [activeTab, setActiveTab] = useState("publications");
  const [publicationDraft, setPublicationDraft] = useState(defaultPublication);
  const [memberDraft, setMemberDraft] = useState(defaultMember);
  const [editPublicationId, setEditPublicationId] = useState(null);
  const [editMemberId, setEditMemberId] = useState(null);
  const [message, setMessage] = useState("");

  const publications = siteData?.publications || [];
  const members = siteData?.members || [];

  const canSavePublication = publicationDraft.title.trim() && publicationDraft.authors.trim();
  const canSaveMember = memberDraft.name.trim() && memberDraft.role.trim();

  const handleLogin = (event) => {
    event.preventDefault();
    const success = login(credentials);
    setMessage(success ? "Welcome back, Dr. Gupta. You are now the site admin." : "Invalid credentials. Please use the correct Anubha account.");
  };

  const clearPublicationForm = () => {
    setPublicationDraft(defaultPublication);
    setEditPublicationId(null);
  };

  const clearMemberForm = () => {
    setMemberDraft(defaultMember);
    setEditMemberId(null);
  };

  const savePublication = () => {
    const newPublication = {
      ...publicationDraft,
      id: editPublicationId || Date.now(),
      year: Number(publicationDraft.year),
    };

    const nextPublications = editPublicationId
      ? publications.map((publication) => (publication.id === editPublicationId ? newPublication : publication))
      : [newPublication, ...publications];

    setSiteData({ ...siteData, publications: nextPublications });
    clearPublicationForm();
    setMessage(editPublicationId ? "Publication updated." : "Publication added.");
  };

  const editPublication = (publication) => {
    setEditPublicationId(publication.id);
    setPublicationDraft(publication);
    setActiveTab("publications");
  };

  const deletePublication = (publicationId) => {
    setSiteData({ ...siteData, publications: publications.filter((publication) => publication.id !== publicationId) });
    setMessage("Publication deleted.");
  };

  const saveMember = () => {
    const newMember = {
      ...memberDraft,
      id: editMemberId || Date.now(),
    };

    const nextMembers = editMemberId ? members.map((member) => (member.id === editMemberId ? newMember : member)) : [newMember, ...members];

    setSiteData({ ...siteData, members: nextMembers });
    clearMemberForm();
    setMessage(editMemberId ? "Team member updated." : "Team member added.");
  };

  const editMember = (member) => {
    setEditMemberId(member.id);
    setMemberDraft(member);
    setActiveTab("team");
  };

  const deleteMember = (memberId) => {
    setSiteData({ ...siteData, members: members.filter((member) => member.id !== memberId) });
    setMessage("Team member deleted.");
  };

  const highlightText = useMemo(() => (admin ? "Admin Dashboard" : "Admin login for Dr. Anubha Gupta"), [admin]);

  if (!admin) {
    return (
      <main className="pt-32 min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-8 py-20">
          <div className="rounded-4xl bg-white border border-slate-200 shadow-lg p-10">
            <h1 className="text-4xl font-bold text-slate-900">{highlightText}</h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Sign in as the SBI Lab administrator to add, edit, and delete publications and team details.
            </p>
            <form onSubmit={handleLogin} className="mt-10 grid gap-6">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                Username
                <input
                  value={credentials.username}
                  onChange={(event) => setCredentials({ ...credentials, username: event.target.value })}
                  className="input-base"
                  placeholder="anubha"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                Password
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
                  className="input-base"
                  placeholder="Enter admin password"
                />
              </label>
              <button className="btn-smooth bg-blue-700 text-white hover:bg-blue-800" type="submit">
                Sign in as Anubha
              </button>
              <p className="text-sm text-slate-500">Use <span className="font-semibold">anubha</span> / <span className="font-semibold">sbilab@123</span></p>
              {message ? <p className="text-sm text-red-600">{message}</p> : null}
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex flex-col gap-8">
          <div className="rounded-4xl bg-white border border-slate-200 shadow-lg p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  Edit publications, manage the research team, and keep the SBI Lab site up to date.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">{user?.displayName}</span>
                <button className="btn-smooth bg-slate-900 text-white hover:bg-slate-800" onClick={logout}>
                  Sign out
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-4xl bg-white border border-slate-200 shadow-lg p-8">
            <div className="flex flex-wrap gap-3">
              <button
                className={`btn-smooth ${activeTab === "publications" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"}`}
                onClick={() => setActiveTab("publications")}
              >
                Publications
              </button>
              <button
                className={`btn-smooth ${activeTab === "team" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"}`}
                onClick={() => setActiveTab("team")}
              >
                Team
              </button>
            </div>
          </div>

          {message ? <div className="rounded-4xl bg-blue-50 border border-blue-100 p-6 text-blue-800">{message}</div> : null}

          {activeTab === "publications" ? (
            <section className="rounded-4xl bg-white border border-slate-200 shadow-lg p-8">
              <h2 className="text-3xl font-semibold text-slate-900">Manage Publications</h2>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">{editPublicationId ? "Edit publication" : "Add a publication"}</h3>
                    <p className="mt-2 text-slate-600 text-sm">Add title, authors, venue and publication details so the site stays updated.</p>
                  </div>

                  <label className="block text-sm font-semibold text-slate-700">
                    Title
                    <input
                      value={publicationDraft.title}
                      onChange={(event) => setPublicationDraft({ ...publicationDraft, title: event.target.value })}
                      className="input-base mt-2"
                      placeholder="Publication title"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-700">
                    Authors
                    <input
                      value={publicationDraft.authors}
                      onChange={(event) => setPublicationDraft({ ...publicationDraft, authors: event.target.value })}
                      className="input-base mt-2"
                      placeholder="Author names"
                    />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Year
                      <input
                        type="number"
                        value={publicationDraft.year}
                        onChange={(event) => setPublicationDraft({ ...publicationDraft, year: event.target.value })}
                        className="input-base mt-2"
                        min="2000"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-700">
                      Type
                      <select
                        value={publicationDraft.type}
                        onChange={(event) => setPublicationDraft({ ...publicationDraft, type: event.target.value })}
                        className="input-base mt-2"
                      >
                        <option>Journal</option>
                        <option>Conference</option>
                        <option>Workshop</option>
                      </select>
                    </label>
                  </div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Venue
                    <input
                      value={publicationDraft.venue}
                      onChange={(event) => setPublicationDraft({ ...publicationDraft, venue: event.target.value })}
                      className="input-base mt-2"
                      placeholder="Journal or conference"
                    />
                  </label>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <button
                      disabled={!canSavePublication}
                      className="btn-smooth bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      type="button"
                      onClick={savePublication}
                    >
                      Save publication
                    </button>
                    <button className="btn-smooth bg-slate-100 text-slate-700" type="button" onClick={clearPublicationForm}>
                      Reset
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Current publications</h3>
                    <p className="mt-2 text-slate-600 text-sm">Select an item to edit or remove outdated entries.</p>
                  </div>
                  <div className="space-y-4">
                    {publications.length === 0 ? (
                      <p className="text-slate-500">No publications stored yet.</p>
                    ) : (
                      publications.map((publication) => (
                        <div key={publication.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm uppercase tracking-[0.2em] text-blue-700 font-semibold">{publication.type}</p>
                              <h3 className="mt-2 text-lg font-semibold text-slate-900">{publication.title}</h3>
                              <p className="mt-2 text-sm text-slate-600">{publication.authors}</p>
                              <p className="mt-1 text-sm text-slate-500">{publication.venue} · {publication.year}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <button
                                className="text-blue-700 font-semibold text-sm"
                                onClick={() => editPublication(publication)}
                              >
                                Edit
                              </button>
                              <button
                                className="text-red-600 font-semibold text-sm"
                                onClick={() => deletePublication(publication.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <section className="rounded-4xl bg-white border border-slate-200 shadow-lg p-8">
              <h2 className="text-3xl font-semibold text-slate-900">Manage Team</h2>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">{editMemberId ? "Edit member" : "Add a team member"}</h3>
                    <p className="mt-2 text-slate-600 text-sm">Keep the lab team page current for students and research scholars.</p>
                  </div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Name or title
                    <input
                      value={memberDraft.name}
                      onChange={(event) => setMemberDraft({ ...memberDraft, name: event.target.value })}
                      className="input-base mt-2"
                      placeholder="Team member name"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-700">
                    Role
                    <input
                      value={memberDraft.role}
                      onChange={(event) => setMemberDraft({ ...memberDraft, role: event.target.value })}
                      className="input-base mt-2"
                      placeholder="Research role"
                    />
                  </label>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <button
                      disabled={!canSaveMember}
                      className="btn-smooth bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      type="button"
                      onClick={saveMember}
                    >
                      Save member
                    </button>
                    <button className="btn-smooth bg-slate-100 text-slate-700" type="button" onClick={clearMemberForm}>
                      Reset
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Current team</h3>
                    <p className="mt-2 text-slate-600 text-sm">Edit or remove members from the lab team page.</p>
                  </div>
                  <div className="space-y-4">
                    {members.length === 0 ? (
                      <p className="text-slate-500">No team members saved yet.</p>
                    ) : (
                      members.map((member) => (
                        <div key={member.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
                              <p className="mt-2 text-sm text-slate-600">{member.role}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <button className="text-blue-700 font-semibold text-sm" onClick={() => editMember(member)}>
                                Edit
                              </button>
                              <button className="text-red-600 font-semibold text-sm" onClick={() => deleteMember(member.id)}>
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
